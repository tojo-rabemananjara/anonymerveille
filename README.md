# Anonymerveille

A small jewelry shop.

| Part | Tool |
| --- | --- |
| Pages | Next.js (React), built ahead of time into static files |
| Hosting | Cloudflare Workers |
| Pieces, stock, orders | Supabase |
| Payment | Stripe Checkout |

`worker/index.ts` is the only server code. It opens checkout and saves paid orders.

## Run it

```bash
npm install
npm run dev
```

`dev` shows the pages only. To run checkout too, copy `.dev.vars.example` to
`.dev.vars`, fill it in, then:

```bash
npm run preview
```

Always build with `npm run build`, not `next build`. It clears Next.js's saved
copy of the catalogue, so new pieces are never missed.

Other commands: `npm test`, `npm run lint`, `npm run typecheck`.

## Put it online

1. **Cloudflare.** Under Workers & Pages, import this repository. Build command
   `npm run build`, deploy command `npx wrangler deploy`. Your address will be
   `https://anonymerveille.<your-account>.workers.dev`.
2. **Stripe, in test mode.** Copy the secret key (`sk_test_…`). Add a webhook
   endpoint at `https://<your address>/api/stripe-webhook` for
   `checkout.session.completed` and `checkout.session.async_payment_succeeded`,
   and copy its signing secret (`whsec_…`).
3. **Supabase.** Under Project Settings, API Keys, copy the secret key
   (`sb_secret_…`).
4. **Back in Cloudflare.** In the Worker's settings, add three secrets:
   `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SUPABASE_SECRET_KEY`.
5. **Buy something** with Stripe's test card `4242 4242 4242 4242`, any future
   date and any code. The order should appear in Supabase under `orders`.

To take real money, replace the sample pieces, then swap both Stripe values for
their live versions. Sample pieces can't be bought with a live key.

## Run the shop

Everything is in the Supabase Table Editor.

- **Change a price or stock:** edit `variants`. `price_cents` is in cents, so
  $68 is `6800`. The site picks it up on the next page load.
- **Add a photo:** upload the photo (4:5, about 960 × 1200) to the `pieces`
  storage bucket, copy its URL and paste it into the piece's
  `image_url`. Until then the piece shows a placeholder.
- **Add a piece:** add a row to `products`, then at least one to `variants`.
  A piece with no sizes gets one variant labelled `One size`. Set `active` to
  true and redeploy, which creates its page.
- **Remove a piece:** set `active` to false.
- **Ship orders:** see `orders` and `order_items`. Set `status` to `shipped`
  when done. `needs_attention` means a piece sold out while someone was paying.
- **Refund:** do it in Stripe, then set `status` to `refunded`.

Shipping price and countries are in `lib/config.ts`.

## Before launch

- Replace the sample pieces: real names, prices, stock and photos, then set
  `is_sample` to false.
- Replace `public/hero-wide.webp` and `public/hero-tall.webp`, which are
  computer-made stand-ins.
- Set the real shipping price.
- Add a contact address and a returns policy. Stripe expects both on the site.
- Decide on sales tax. The shop doesn't collect any yet.
- Turn on receipt emails in Stripe.
- Supabase's free plan pauses a project after a week without activity, and has
  no automatic backups. Its paid plan removes both limits.
