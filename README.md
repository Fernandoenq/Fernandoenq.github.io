# Fernando Filho Studio (`fernandofilho.com`)

Flagship commercial studio and engineering archive of **Fernando Almeida da Silva Filho** (`55.839.541 Fernando Almeida da Silva Filho`, CNPJ `55.839.541/0001-08`).

## Architecture & Performance

- **Delivery:** Pure zero-build static HTML5, CSS3, GLSL WebGL shaders, and vanilla ES/IIFE JavaScript served over GitHub Pages Edge CDN (`<0.7s` 4G LCP, zero tracking cookies, zero backend attack surface).
- **Languages:** English (`en`, primary default), Portuguese — Brazil (`pt-BR`), Portuguese — Portugal (`pt-PT`), and Spanish (`es`).
- **AI & Search Discovery:** [`/llms.txt`](./llms.txt), [`/robots.txt`](./robots.txt), [`/sitemap.xml`](./sitemap.xml), and JSON-LD `Person` + `ProfessionalService` structured data.

## Routes

- `/` — Flagship Studio (`index.html`, `flagship/`)
- `/engineering/` — Complete Systems, Native Rust, Unity 6 & Robotics Archive (`engineering/index.html`, `assets/`)
- `/studio/` — Studio overview mirror (`studio/index.html`)
- `/demos/spatial-cpq/` — Interactive 1:50 Parametric `.SVG` CAD & 3D WebGL CPQ Engine
- `/demos/b2b-ai-erp/` — Interactive AI B2B Proposal & Paginated A4 Contract Demo
- `/demos/arena-3d/` — GPU-Instanced 3D Sports Arena Sightline & Virtual Ticketing POV

## Security Baseline (`FERNANDO ARCH`)

- **Subresource Integrity (SRI):** Every third-party CDN script (`three.min.js`, `gsap.min.js`, `ScrollTrigger.min.js`, `lenis.min.js`, `OrbitControls.js`, `tween.umd.js`) is pinned to an immutable version with `integrity="sha384-..."` and `crossorigin="anonymous"`.
- **Content Security Policy (CSP) & Referrer Policy:** Enforced across all HTML entrypoints (`object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `connect-src 'self'`, `strict-origin-when-cross-origin`).
- **Vulnerability Disclosure:** [`/.well-known/security.txt`](./.well-known/security.txt) (RFC 9116).

## Verification

```bash
node tests/verify-security.test.js
```
