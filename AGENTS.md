# AGENTS.md — Fernando Filho Studio (`fernandofilho.com`)

## Rules & Invariants

1. **Primary Language:** English (`en`) is the default language on `/` and `/engineering/` unless explicitly overridden via `?lang=pt-br`, `?lang=pt-pt`, or `?lang=es`.
2. **Sub-Second Zero-Bloat Delivery:** Keep static HTML/CSS/JS dependency-free at build time (`<0.7s` 4G LCP). Never add heavy bundler bloat or third-party tracking pixels.
3. **Security (`FERNANDO ARCH`):**
   - Every external `<script src="https://...">` MUST carry an exact `integrity="sha384-..."` and `crossorigin="anonymous"`.
   - Maintain `<meta http-equiv="Content-Security-Policy">` and `<meta name="referrer" content="strict-origin-when-cross-origin">` across all HTML entrypoints.
   - Run `node tests/verify-security.test.js` before committing.
4. **AI & Search Discovery:** Keep `llms.txt`, `robots.txt`, `sitemap.xml`, and JSON-LD structured data synchronized whenever routes or core offers change.
