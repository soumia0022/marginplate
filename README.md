# MarginPlate

Free, no-signup Dish Margin Checker for independent cafés and restaurants, plus costing and pricing guides.
Live at https://marginplate.marginplate.workers.dev (Cloudflare Workers, deployed from `main`).

Built with Next.js (Pages Router) as a static export: `npm run build` writes plain HTML, CSS and JS to `out/`,
which the Worker serves as static assets. There is no server rendering, so the strict Content-Security-Policy
(no inline scripts) still holds.

## Working on it

```sh
npm install
npm run dev      # Next.js dev server at http://localhost:3000 (no /api/contact)
npm run build    # static site in ./out
npx wrangler dev # the real thing: built site + contact form Worker + _headers, at http://localhost:8787
npm test         # contact form Worker tests
```

## Where things are

- `pages/` one file per URL: `index.jsx` (landing page and checker), the five guides, `guides/index.jsx`,
  `privacy.jsx`, `terms.jsx`, `contact.jsx` and `404.jsx`. `_app.jsx` adds the privacy banner to every page;
  `_document.jsx` loads `public/assets/boot.js` in `<head>`.
- `components/` shared pieces: `PageHead` (title, description, canonical, Open Graph, JSON-LD, stylesheets),
  `SiteHeader`, `SiteFooter`, `ThemeToggle`, `Consent` (privacy banner and consent-gated Cloudflare Web Analytics),
  `Checker` (the Dish Margin Checker UI) and `ContactForm`.
- `lib/checker.js` the checker's maths and fix suggestions, and the saved menu (`localStorage` key `marginplate-checker-v1`).
- `lib/motion.js` GSAP + ScrollTrigger + Lenis motion (`useMotion()`); off for reduced motion.
- `public/` copied as-is: `assets/site.css`, `assets/home.css` (landing page), `guide.css`, fonts, icons,
  `_headers` (HSTS, CSP and friends), `robots.txt`, `sitemap.xml`, `site.webmanifest`.
- `public/assets/boot.js` runs before first paint: applies the saved light/dark choice (no flash) and hides the
  checker figures until a saved menu has loaded.
- `worker.js` handles `/api/contact` (validation, Cloudflare Turnstile, sends via Resend); everything else is static.
  Settings are Worker secrets: `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, `CONTACT_TO`.
- `wrangler.jsonc` Worker config. Its `build.command` runs `npm run build` before every deploy, version upload and preview.

Analytics: the Cloudflare Web Analytics site token is `CF_ANALYTICS_TOKEN` in `components/Consent.jsx`. It only loads after a visitor says yes.
Fonts: Inter and Inter Tight, self-hosted under the SIL Open Font License (`public/assets/fonts/OFL.txt`).
GSAP (Standard License) and Lenis (MIT) come from npm.
