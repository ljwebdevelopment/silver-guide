# Silver Guide

A production-ready storefront for a premium men's accessories brand — watches,
wallets, sunglasses, bracelets, rings, chains, belts, and gift sets. Built
with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion,
architected for CJ Dropshipping fulfillment and Stripe payments.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env.local` and fill in credentials to enable live
checkout and product sourcing (see below — the site runs fully without them,
using local mock data and a Stripe-not-configured message at checkout).

## Project Structure

```
src/
  app/
    (site)/          # All storefront pages — gets the full nav/announcement/footer chrome
      page.tsx        # Homepage
      shop/            # /shop and /shop/[category] — filter, sort, search, paginate
      product/[slug]/  # Product detail page
      cart/            # Full-page cart (mirrors the slide-out drawer)
      account/         # Login/register, orders, wishlist, addresses, returns, tracking
      about/ contact/ faq/ policies/   # Static + policy pages
    checkout/         # Deliberately outside (site) — minimal chrome, no nav/footer
    api/              # Route handlers: Stripe checkout + webhook, CJ webhook, newsletter
    layout.tsx        # Root shell: fonts, theme provider, cart drawer, quick view modal
  components/
    layout/ home/ shop/ product/ cart/ checkout/ account/ policy/ ui/
  lib/
    data/             # Mock product/category/testimonial/FAQ/order data
    store/            # Zustand stores: cart, wishlist, recently-viewed, addresses, auth, UI
    cj-dropshipping.ts  # CJ Dropshipping integration boundary (typed, currently mocked)
    stripe.ts           # Stripe server client + Checkout Session builder
    types.ts            # Product/Order/Address types, modeled close to CJ's SKU shape
```

## Integration Architecture

**Stripe** — `lib/stripe.ts` builds a Stripe Checkout Session
(`app/api/checkout`) covering card, Apple Pay, Google Pay, and PayPal without
custom payment UI (Stripe Checkout handles PCI scope and wallet detection).
`app/api/webhooks/stripe` verifies the webhook signature and is the hook
point for pushing a paid order to CJ Dropshipping.

**CJ Dropshipping** — `lib/cj-dropshipping.ts` is the single boundary
between the storefront and CJ's API: `syncProduct()` for live catalog data,
`createCjOrder()` for fulfillment, `getCjOrderStatus()` for tracking.
`Product.cjProductId` and the variant `sku` fields exist so real CJ SKUs can
be dropped in without a schema change. Until `CJ_API_EMAIL` / `CJ_API_KEY`
are set, these are typed no-ops and the site runs on the mock catalog in
`lib/data/products.ts`.

**Auth & persistence** — cart, wishlist, recently-viewed, saved addresses,
and the account session are all local (zustand + localStorage) so the full
UI is testable with zero backend. `lib/store/auth-store.ts` is explicitly a
front-end scaffold — swap in a real provider (NextAuth, Clerk, Supabase
Auth) and the account pages/gating logic don't need to change.

**Product imagery** — no real product photography exists yet (products are
sourced through CJ Dropshipping). `components/ui/product-media.tsx` renders
on-brand generative placeholder art per category instead of stock photos, so
there's nothing mismatched or broken-looking pre-launch. Swap in real photos
by pointing `Product.images` at CJ/CDN URLs — `ProductMedia` renders
whatever's given, no code changes required elsewhere.

## Environment Variables

See `.env.example`. Everything is optional for local development — the site
falls back to mock data and disables live checkout with a clear message
until `STRIPE_SECRET_KEY` is set.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run lint` — ESLint
