# Systems Architecture: carlomatic.com

## Architecture Constitution (Normative)
- **SYS-01 Static-First Delivery**: All public routes (`/`, `/imprint`, `/privacy`) must ship as prerendered static HTML in `dist/` with full content and route-specific `<title>`, `<meta name="description">`, and `<link rel="canonical">`.
- **SYS-02 Consent Gate**: GA4 tracking and third-party iframes (YouTube, Spotify) must not load before explicit user consent (`cookieConsent === 'accepted'`).
- **SYS-03 Single Content Truth**: Core entity metadata (name, roles, URLs, talks, podcasts) must stay consistent across `src/data/`, `index.html` JSON-LD, `public/llms.txt`, and `public/llms-full.txt`.
- **SYS-04 Bot & LLM Openness**: `robots.txt`, Cloudflare Bot Management, and HTML output must allow search engines, AI search, and AI training crawlers unless explicitly changed by the owner.

## System Record (Descriptive)
- **Frontend Stack**: React 19, TypeScript 5.9, Vite 7, Tailwind CSS 4, Framer Motion 12, React Router 7 (`BrowserRouter`), Lucide Icons.
- **Prerendering**: `src/entry-prerender.tsx` compiled via `vite build --ssr` and executed by `scripts/prerender.mjs` to emit `dist/index.html`, `dist/imprint/index.html`, `dist/privacy/index.html`, and `dist/404.html`.
- **Routing**: Clean paths (`/`, `/imprint`, `/privacy`) with `LegacyHashRedirect` for old `#/imprint` and `#/privacy` hashes.
- **i18n**: Client-side EN/DE via `LanguageContext` (`?lang=de|en`, `.de` TLD, or `navigator.language`).
- **Deployment**: Static `dist/` pushed to `gh-pages` branch; fronted by Cloudflare CDN/Reverse Proxy (`proxied: true`, `ssl: full`, HSTS + edge security headers).
