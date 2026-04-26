# Listify AI — Shopify Listing Agent

> Upload a product photo. Get a complete Shopify listing in 8 seconds.

**Stack:** Next.js 16 + TypeScript + Tailwind CSS + OpenAI Vision + Shopify Admin API + Stripe

**Status:** Live at `http://localhost:3000` (dev) — deploy to Vercel + connect domain + add Stripe products to go live.

---

## Quick Start

```bash
npm install
cp .env.local.example .env.local
# Fill in your .env.local
npm run dev
```

## What's Built

- `/` — Landing page with waitlist form (live, 200 OK)
- `/dashboard` — Merchant dashboard: upload photo → get listing → push to Shopify
- `/api/waitlist` — POST email, join waitlist
- `/api/generate` — POST photo → returns generated listing (mock; wire to OpenAI Vision)
- `/api/shopify/push` — POST listing → creates product in Shopify (mock; wire to Shopify Admin API)
- `/api/stripe/checkout` — POST {plan, email} → returns Stripe Checkout URL

## To Go Live

1. **Create GitHub repo** → push code → connect to Vercel → deploy
2. **Add env vars** in Vercel: `OPENAI_API_KEY`, `STRIPE_SECRET_KEY`, `SHOPIFY_ADMIN_API_ACCESS_TOKEN`, `SHOPIFY_STORE_DOMAIN`
3. **Create Stripe products** in dashboard → copy Price IDs → update `app/api/stripe/checkout/route.ts`
4. **Wire Shopify** in `app/api/generate/route.ts` → send photo to OpenAI Vision API
5. **Wire Shopify push** in `app/api/shopify/push/route.ts` → use `@shopify/shopify-api` to create product
6. **Connect domain** → `listifyai.com` or similar

## Domain Idea

`listify.ai` / `listifyai.com` — short, clear, AI-sounding.

---

## Revenue Model

- $79/mo Starter (1 store, 200 listings)
- $149/mo Growth (3 stores, unlimited) ← primary target
- $349/mo Agency (unlimited)

## Outreach (see OUTREACH.md)

Priority: Reddit → Shopify Founders Facebook Group → Cold DMs → Cold email
