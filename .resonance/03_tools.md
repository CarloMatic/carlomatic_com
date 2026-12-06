# Tools & Boundaries: carlomatic.com

## Toolchain
- **Package Manager**: `npm` (`package-lock.json`)
- **Build**: `npm run build` (`tsc -b && vite build && vite build --ssr src/entry-prerender.tsx --outDir dist-ssr && node scripts/prerender.mjs`)
- **Tests**: `npm run test:run` (Vitest + Testing Library + jsdom)
- **Lint**: `npm run lint` (ESLint)
- **Deploy**: `npm run deploy` (`gh-pages -d dist`, requires explicit user approval before shipping)

## Infrastructure & External Services
- **Hosting**: GitHub Pages (`carlomatic.github.io`, custom domain `carlomatic.com` via `public/CNAME`)
- **DNS / Edge**: Cloudflare Free Plan (Zone ID `55a2d7459a1ca2bf608871a5a99132a7`, Account `86a814d1d6cb392eb34b7dd2dcaeae1a`, Orange Cloud proxied with edge security headers & bot-open config)
- **Analytics**: Google Analytics 4 (`react-ga4`, gated behind cookie consent, ID via `VITE_GA_MEASUREMENT_ID` in `.env`)
- **Embeds**: YouTube (`youtube-nocookie.com`) and Spotify (`open.spotify.com`), both gated behind cookie consent

## Guardrails
- Never commit `.env` or secrets.
- Never deploy to `gh-pages` or push to `origin` without explicit approval.
- Never expose build artifacts like `stats.html` inside `dist/`.
