# Project Memory

The compound-knowledge index for `carlomatic.com`. Loaded at the start of every session.

## Lessons
- **Cloudflare Managed robots.txt trap.** Turning on Cloudflare Proxy (Orange Cloud) with default `is_robots_txt_managed: true` + `ai_training: disallow` silently injects `ai-train=no` and blocks AI crawlers at the edge. Keep `is_robots_txt_managed: false` and `bot_preference_sync_enabled: false` for bot-open sites.
- **Pure React SPAs hide content from LLM crawlers.** Most AI crawlers do not execute JS. Always prerender `/`, `/imprint`, and `/privacy` at build time via `scripts/prerender.mjs` into `dist/`.
- **Do not output bundle visualizers into `dist/`.** `rollup-plugin-visualizer` wrote `dist/stats.html`, exposing build internals publicly on GitHub Pages. Keep `stats.html` in the repo root and gitignored.
- **No `onClick` window.open for primary links.** Search and LLM bots do not treat JS `onClick` handlers as links; use semantic `<a href="..." rel="me noopener noreferrer">` elements.

## Decisions
- 2026-12-06 **Enable Cloudflare Proxy (Orange Cloud, `proxied: true`) with `ssl: full`, edge security headers, bot-open settings, and GDPR CDN disclosure in `Privacy.tsx`.** Provides HTTP/3, Brotli, Early Hints, HSTS, `frame-ancestors 'none'`, and Cloudflare Bot Analytics without blocking AI crawlers.
- 2026-12-06 **Use `BrowserRouter` + static prerendered HTML files (`dist/imprint/index.html`, `dist/privacy/index.html`, `dist/404.html`)** with a `LegacyHashRedirect` shim for old `#/imprint` and `#/privacy` links.
- 2026-12-06 **Upgrade project to Resonance v2.5.47** using the transactional updater (`resonance_update.py`).

---

[View State (active context)](01_state.md) | [View Soul (vision and laws)](00_soul.md)
