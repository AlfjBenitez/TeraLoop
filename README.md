# TerraLoop

Environmental services website, built with Nuxt.

## Pages

- `/` — homepage
- `/services` — environmental service areas
- `/about` — company philosophy and values
- `/contact` — project brief builder
- `/payment` — quote/payment handoff
- `/payment-return` — informational page after returning from Stripe
- `/payment-policy` — draft payment, cancellation and refund policy
- `/terms` — draft terms of service
- `/privacy` — draft privacy notice

Shared chrome lives in `app/layouts/default.vue`, `app/components/SiteHeader.vue`, and `app/components/SiteFooter.vue`. Page content is in `app/pages/`. Styles are in `app/assets/site.css`.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

`npm run generate` produces a static site in `.output/public`.

## Customize

1. Edit the page components in `app/pages/`.
2. Adjust brand colors and typography in `app/assets/site.css` (`:root`).
3. Replace external Unsplash photo URLs with your own image files in `public/` for a fully self-hosted design.
4. Connect `/contact` to a real email service or API if you need to receive enquiries. The current contact tool only copies or downloads a brief. It does not transmit or save visitor data.
5. Replace the provisional broad service descriptions with TerraLoop's actual offerings before public launch.

## Stripe

The customer types the GBP amount on `/payment`. `server/api/checkout.post.ts` creates a Stripe Checkout Session for that amount, with card and Bacs Direct Debit. Card and bank details are entered on Stripe. `/payment-return` asks Stripe for the result and shows the confirmed amount.

1. Copy `.env.example` to `.env`.
2. Set `STRIPE_SECRET_KEY` to your Stripe secret key (`sk_test_...` first). This is the only secret. It stays on the server.
3. Restart the dev server. On `/payment`, enter an amount, acknowledge the policy, and continue to Stripe.

`/payment-return` deliberately does not say "payment successful". A browser redirect is not proof. Reconcile charges in the Stripe Dashboard.

Before collecting money, finalize the draft payment/refund policy, terms and privacy notice with your real company details and applicable law.

## Notes

- Google Fonts and Unsplash photography are referenced externally, so those resources need an internet connection.
- The website includes accessibility-friendly navigation, form validation, responsive layout rules, and reduced-motion handling.
- `dist/` is the previous plain HTML site. The Nuxt app is the source of truth now.
