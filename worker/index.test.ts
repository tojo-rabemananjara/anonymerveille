import Stripe from "stripe";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import type { Piece } from "../lib/catalogue";
import worker, { type Env } from "./index";

const RING = "11111111-1111-4111-8111-111111111111";
const CUFF = "22222222-2222-4222-8222-222222222222";

const piece = (over: Partial<Piece>): Piece => ({
  id: "p", slug: "ring", name: "Dome ring", type: "rings", description: "",
  material: "", dimensions: "", image_url: "/pieces/dome-ring.webp",
  image_alt: "", is_sample: false, variants: [], ...over,
});
const catalogue = [
  piece({
    variants: [
      { id: RING, label: "Size 6", price_cents: 6800, stock: 3 },
      { id: "other", label: "Size 7", price_cents: 6800, stock: 1 },
    ],
  }),
  piece({
    name: "Ball cuff",
    variants: [{ id: CUFF, label: "One size", price_cents: 6200, stock: 0 }],
  }),
];

const env: Env = {
  ASSETS: { fetch: async () => new Response("page") },
  STRIPE_SECRET_KEY: "sk_test_x",
  STRIPE_WEBHOOK_SECRET: "whsec_x",
  SUPABASE_SECRET_KEY: "sb_secret_x",
};

let calls: { url: string; body: string; headers: Headers }[];
let saveStatus: number;

beforeEach(() => {
  calls = [];
  saveStatus = 200;
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("fetch", async (input: string | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, body: String(init?.body ?? ""), headers: new Headers(init?.headers) });
    if (url.includes("/rest/v1/products")) return Response.json(catalogue);
    if (url.includes("/rpc/record_order")) return Response.json("order-id", { status: saveStatus });
    if (url.includes("/line_items")) {
      return Response.json({
        object: "list",
        data: [{
          description: "Dome ring, size 6",
          quantity: 2,
          price: { unit_amount: 6800, product: { metadata: { variant_id: RING } } },
        }],
      });
    }
    return Response.json({ id: "cs_1", url: "https://checkout.stripe.com/pay" });
  });
});
afterEach(() => vi.unstubAllGlobals());

const post = (path: string, body: string, headers = {}) =>
  new Request(`https://shop.example${path}`, { method: "POST", body, headers });
const checkout = (items: unknown, over: Partial<Env> = {}) =>
  worker.fetch(post("/api/checkout", JSON.stringify({ items })), { ...env, ...over });
const stripeCall = () => calls.find((c) => c.url.includes("/checkout/sessions"));

test("checkout charges the database price, whatever the browser claims", async () => {
  const response = await checkout([{ variantId: RING, quantity: 2, price_cents: 1 }]);
  expect(await response.json()).toEqual({ url: "https://checkout.stripe.com/pay" });
  const sent = new URLSearchParams(stripeCall()!.body);
  expect(sent.get("line_items[0][price_data][unit_amount]")).toBe("6800");
  expect(sent.get("line_items[0][quantity]")).toBe("2");
  expect(sent.get("line_items[0][price_data][product_data][metadata][variant_id]")).toBe(RING);
  expect(sent.get("shipping_options[0][shipping_rate_data][fixed_amount][amount]")).toBe("600");
  expect(sent.get("line_items[0][price_data][product_data][images][0]")).toBe("https://shop.example/pieces/dome-ring.webp");
  expect(sent.get("success_url")).toBe("https://shop.example/thank-you");
});

test("checkout works for a piece without a photo", async () => {
  const [ring] = catalogue;
  ring.image_url = "";
  expect((await checkout([{ variantId: RING, quantity: 1 }])).status).toBe(200);
  expect(stripeCall()!.body).not.toContain("images");
  ring.image_url = "/pieces/dome-ring.webp";
});

test.each([
  ["sold out", [{ variantId: CUFF, quantity: 1 }], /sold out/],
  ["more than we have", [{ variantId: RING, quantity: 4 }], /Only 3 left/],
  ["more than we have, split over two lines",
    [{ variantId: RING, quantity: 2 }, { variantId: RING, quantity: 2 }], /Only 3 left/],
  ["unknown piece", [{ variantId: "nope", quantity: 1 }], /no longer available/],
])("checkout refuses: %s", async (_, items, message) => {
  const response = await checkout(items);
  expect(response.status).toBe(409);
  expect((await response.json()).error).toMatch(message);
  expect(stripeCall()).toBeUndefined();
});

test.each([[[]], [null], [[{ variantId: RING, quantity: -1 }]], [[{ variantId: RING, quantity: 1.5 }]], [[null]]])(
  "checkout rejects a malformed bag: %j",
  async (items) => expect((await checkout(items)).status).toBe(400),
);

test("sample pieces can be bought in test mode but never in live mode", async () => {
  catalogue[0].is_sample = true;
  const items = [{ variantId: RING, quantity: 1 }];
  expect((await checkout(items)).status).toBe(200);
  expect((await checkout(items, { STRIPE_SECRET_KEY: "sk_live_x" })).status).toBe(409);
  catalogue[0].is_sample = false;
});

test("checkout says it isn't open until Stripe is connected", async () => {
  const response = await checkout([{ variantId: RING, quantity: 1 }], { STRIPE_SECRET_KEY: undefined });
  expect(response.status).toBe(503);
});

async function webhook(over = {}, secret = "whsec_x") {
  const payload = JSON.stringify({
    id: "evt_1", object: "event", type: "checkout.session.completed",
    data: {
      object: {
        id: "cs_1", payment_status: "paid", amount_total: 14200, currency: "usd",
        livemode: false, shipping_cost: { amount_total: 600 },
        customer_details: { email: "a@example.com", name: "Card Name" },
        collected_information: {
          shipping_details: { name: "Ship Name", address: { city: "Paris" } },
        },
        ...over,
      },
    },
  });
  const signature = await new Stripe("sk_test_x").webhooks.generateTestHeaderStringAsync({
    payload, secret,
    cryptoProvider: Stripe.createSubtleCryptoProvider(),
  });
  return worker.fetch(post("/api/stripe-webhook", payload, { "stripe-signature": signature }), env);
}
const saved = () => calls.find((c) => c.url.includes("record_order"));

test("a paid order is saved with its pieces", async () => {
  expect((await webhook()).status).toBe(200);
  expect(saved()!.headers.get("apikey")).toBe("sb_secret_x");
  expect(JSON.parse(saved()!.body)).toEqual({
    p_order: {
      stripe_session_id: "cs_1", email: "a@example.com", customer_name: "Ship Name",
      shipping_address: { city: "Paris" }, shipping_cents: 600, total_cents: 14200,
      currency: "usd", livemode: false,
    },
    p_items: [{ variant_id: RING, name: "Dome ring, size 6", unit_cents: 6800, quantity: 2 }],
  });
});

test("a forged webhook is refused", async () => {
  expect((await webhook({}, "whsec_wrong")).status).toBe(400);
  expect(saved()).toBeUndefined();
});

test("an unpaid session is not saved", async () => {
  expect((await webhook({ payment_status: "unpaid" })).status).toBe(200);
  expect(saved()).toBeUndefined();
});

test("a failed save returns an error, so Stripe retries", async () => {
  saveStatus = 500;
  expect((await webhook()).status).toBe(500);
});
