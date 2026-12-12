# MarginPlate

Free, no-signup Dish Margin Checker for independent cafés and restaurants, plus costing and pricing guides.
Live at https://marginplate.marginplate.workers.dev (Cloudflare Workers static assets, deployed from `main`).

- `index.html` landing page and checker; checker logic in `assets/checker.js`
- `assets/site.css`, `assets/site.js` shared header, footer, privacy banner and analytics loader
- `privacy/`, `terms/` legal pages (fill in the highlighted placeholders); `404.html` custom not-found page
- `contact/` contact form; `worker.js` handles `/api/contact` (validation, Cloudflare Turnstile, sends via Resend). Settings are Worker secrets: `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, `CONTACT_TO`. Tests: `npm test`
- `_headers` security headers (HSTS, CSP and friends); `wrangler.jsonc` asset config
- Analytics: paste the Cloudflare Web Analytics site token into `CF_ANALYTICS_TOKEN` in `assets/site.js`. It only loads after a visitor says yes.
- Fonts: Inter and Inter Tight, self-hosted under the SIL Open Font License (`assets/fonts/OFL.txt`).
