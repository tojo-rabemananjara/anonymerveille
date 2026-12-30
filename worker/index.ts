import Stripe from "stripe";
import { fetchCatalogue } from "../lib/catalogue";
import {
  CheckoutError,
  lineName,
  parseItems,
  resolveLines,
} from "../lib/checkout";
import {
  CURRENCY,
  SHIPPING_CENTS,
  SHIPPING_COUNTRIES,
  SHIPPING_LABEL,
  SUPABASE_URL,
} from "../lib/config";

export type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  STRIPE_SECRET_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  SUPABASE_SECRET_KEY?: string;
};

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    const route =
      pathname === "/api/checkout"
        ? checkout
        : pathname === "/api/stripe-webhook"
          ? stripeWebhook
          : null;

    if (!route) {
      return pathname.startsWith("/api/")
        ? fail(404, "Not found")
        : env.ASSETS.fetch(request);
    }
    if (request.method !== "POST") return fail(405, "Method not allowed");
    try {
      return await route(request, env);
    } catch (error) {
      console.error(pathname, error);
      return fail(500, "Something went wrong on our side. Please try again.");
    }
  },
};
export default worker;

const fail = (status: number, error: string) =>
  Response.json({ error }, { status });

const stripeClient = (key: string) =>
  new Stripe(key, { httpClient: Stripe.createFetchHttpClient() });

/** Turns a bag into a Stripe Checkout page and returns its address. */
async function checkout(request: Request, env: Env) {
  if (!env.STRIPE_SECRET_KEY) {
    return fail(503, "Checkout isn’t open yet. Please check back soon.");
  }
  const items = parseItems(await request.json().catch(() => null));
  if (!items) return fail(400, "Your bag couldn’t be read. Please refresh.");

  const live = /^(sk|rk)_live_/.test(env.STRIPE_SECRET_KEY);
  let lines;
  try {
    lines = resolveLines(items, await fetchCatalogue(), { live });
  } catch (error) {
    if (error instanceof CheckoutError) return fail(409, error.message);
    throw error;
  }

  const { origin } = new URL(request.url);
  const session = await stripeClient(
    env.STRIPE_SECRET_KEY,
  ).checkout.sessions.create({
    mode: "payment",
    line_items: lines.map((line) => ({
      quantity: line.quantity,
      price_data: {
        currency: CURRENCY,
        unit_amount: line.variant.price_cents,
        product_data: {
          name: lineName(line),
          // Stripe can only show pictures it can reach over https.
          images: line.piece.image_url && origin.startsWith("https:")
            ? [new URL(line.piece.image_url, origin).href]
            : undefined,
          metadata: { variant_id: line.variant.id },
        },
      },
    })),
    shipping_address_collection: { allowed_countries: [...SHIPPING_COUNTRIES] },
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          display_name: SHIPPING_LABEL,
          fixed_amount: { amount: SHIPPING_CENTS, currency: CURRENCY },
        },
      },
    ],
    // Short-lived, so an abandoned page can't sell a piece long after it's gone.
    // Stripe's minimum is 30 minutes.
    expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
    success_url: `${origin}/thank-you`,
    cancel_url: `${origin}/bag`,
  });
  return Response.json({ url: session.url });
}

/** Stripe calls this after payment. A non-2xx answer makes Stripe try again. */
async function stripeWebhook(request: Request, env: Env) {
  const { STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, SUPABASE_SECRET_KEY } = env;
  if (!STRIPE_SECRET_KEY || !STRIPE_WEBHOOK_SECRET || !SUPABASE_SECRET_KEY) {
    throw new Error("Webhook called before all three secrets were set");
  }
  const stripe = stripeClient(STRIPE_SECRET_KEY);

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      await request.text(),
      request.headers.get("stripe-signature") ?? "",
      STRIPE_WEBHOOK_SECRET,
      undefined,
      Stripe.createSubtleCryptoProvider(),
    );
  } catch {
    return fail(400, "Invalid signature");
  }

  if (
    event.type !== "checkout.session.completed" &&
    event.type !== "checkout.session.async_payment_succeeded"
  ) {
    return Response.json({ ignored: event.type });
  }
  const session = event.data.object;
  // Bank-style payments complete first and are paid later, in a second event.
  if (session.payment_status === "unpaid") {
    return Response.json({ waiting: true });
  }

  const lines = await stripe.checkout.sessions.listLineItems(session.id, {
    limit: 100,
    expand: ["data.price.product"],
  });
  const shipping = session.collected_information?.shipping_details;

  const saved = await fetch(`${SUPABASE_URL}/rest/v1/rpc/record_order`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_SECRET_KEY,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      p_order: {
        stripe_session_id: session.id,
        email: session.customer_details?.email ?? null,
        customer_name: shipping?.name ?? session.customer_details?.name ?? null,
        shipping_address: shipping?.address ?? null,
        shipping_cents: session.shipping_cost?.amount_total ?? 0,
        total_cents: session.amount_total,
        currency: session.currency,
        livemode: session.livemode,
      },
      p_items: lines.data.map((line) => ({
        variant_id: (line.price?.product as Stripe.Product).metadata.variant_id,
        name: line.description,
        unit_cents: line.price?.unit_amount,
        quantity: line.quantity,
      })),
    }),
  });
  if (!saved.ok) {
    throw new Error(`Order not saved: ${saved.status} ${await saved.text()}`);
  }
  return Response.json({ saved: true });
}
