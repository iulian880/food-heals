# food-heals

**Good food. A little wild.** A bilingual English/Romanian restaurant showcase built around cinematic food photography, editorial typography and carefully orchestrated motion.

## Experience

- Custom photographic hero, masked type entrance, scroll-linked parallax, botanical details, magnetic links and contextual image cursor.
- Eight seasonal dishes, dietary filters, sorting, full dish details and interactive bag.
- Five neighbourhoods around Timișoara, synchronized with delivery selection and the inquiry form.
- Weekly/monthly meal plans and transparent local preview checkout.
- Validated inquiry form; no messages leave the browser and no payments are charged.
- Responsive layouts, keyboard-accessible overlays, focus restoration and full reduced-motion support.
- Self-hosted fonts and local imagery; no external font or image requests.

## Development

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

React 19, TypeScript, Vite, Tailwind CSS and GSAP/ScrollTrigger. Relative asset paths support deployment under a subdirectory. The existing GitHub Pages workflow builds pushes to `main` or `master`.

## Browser verification

`scripts/verify-showcase.mjs` checks EN/RO at desktop, tablet and mobile sizes, menu and bag interactions, keyboard focus, forms, image failure and reduced motion. It requires a separately available Puppeteer module and Chrome. To use an existing browser harness:

```sh
PUPPETEER_MODULE=/absolute/path/to/puppeteer-module.js \
CHROME_PATH=/absolute/path/to/chrome \
node scripts/verify-showcase.mjs
```

`SHOWCASE_URL` defaults to `http://127.0.0.1:5173`. Visual evidence is saved to `docs/design-review/`. Design decisions are documented in `DESIGN.md`; the generated hero asset record is in `docs/design-review/hero-asset.md`.

## Interactive 3D plating

The Plating Atelier assembles real geometric ingredients on scroll. All eight menu plates have a 3D miniature; click one to replay the plating, separate ingredients or rotate it by dragging or using buttons. Models are authored in `src/three/plateModel.ts`, and the lazily loaded scene lifecycle is in `src/three/plateScene.ts`. Photographs remain available as a WebGL fallback.

Run `scripts/verify-plating.mjs` with the same Puppeteer environment above (default URL: `http://127.0.0.1:4173`). Evidence is in `docs/plating-review/`. These are stylized illustrative models rather than scans of real dishes.
