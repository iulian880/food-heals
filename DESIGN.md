# food-heals — A little wild

A contemporary European restaurant editorial. The food leads; typography gives it a voice; motion reveals the care behind it.

## Art direction

Midnight olive `#20251d`, warm paper `#f1eee5`, soft limestone `#e8e6da`, garden sage `#dfe2d2`, butter gold `#e5cc8d`. The dark photographic opening transitions to quiet editorial reading surfaces, a monochrome kitchen scene and a dramatic typographic close.

Self-hosted STIX Two Text provides large, lightly tracked roman and italic headlines. Onest provides discreet supporting typography. JetBrains Mono remains available for nutritional details in the dish inspector. All fonts include Romanian diacritics.

The custom culinary hero is an AI-generated editorial concept, not documentary photography of an actual restaurant. The generation record is in `docs/design-review/hero-asset.md`.

## Composition

- Full-viewport photographic hero with two masked title lines, warm ivory/gold typography, a rotating typographic seal and a direct menu action.
- Philosophy composed as a botanical margin annotation, large scroll-highlighted statement and panoramic harvest photograph.
- Seasonal menu with three initial plates, dietary filtering, sorting and full-menu expansion. Images carry the layout; nutrition and ordering remain accessible below them.
- Full-width kitchen photography with scroll-linked depth and a three-part culinary story.
- Neighbourhood selector synchronizes delivery coverage with the inquiry form and bag.
- Three meal rituals with weekly/monthly controls; local preview bag and checkout.
- Validated concierge form and oversized wordmark footer.

Desktop layout uses fluid gutters and three-column menu and plan grids. At 760px and below the experience becomes a single-column editorial flow, with a keyboard-accessible mobile navigation overlay. The 320px Romanian headline has its own fit adjustment.

## Motion

GSAP orchestrates the masked hero title, subtle hero image scale, image parallax, word color progression, section entrances and the kitchen rule. ScrollTrigger refreshes after fonts load and whenever the page changes size, including menu filtering and expansion. All GSAP contexts, observers and listeners are cleaned up.

CSS handles menu transitions, neighbourhood photo changes and modal/drawer entrances. Fine-pointer visitors get a following image-discovery label and subtly magnetic links. These enhancements never replace the native pointer or native document scrolling.

`prefers-reduced-motion: reduce` removes all continuous/scroll-linked motion and transitions while leaving every element visible and every action usable.

## Interaction and accessibility

The main navigation remains available during scrolling. Dialogs lock background scrolling, isolate the background with `inert`, trap keyboard focus, close on Escape and restore their invoking control. Dish quantities are announced in a polite live region.

All forms have visible labels. Validation links to the corresponding field and focuses the error summary. Confirmation explicitly states that this showcase sends no email and charges no payment. Image containers reserve their layout and provide a named botanical fallback if an image fails.

Validation evidence and screenshots live in `docs/design-review/`. The browser script is `scripts/verify-showcase.mjs`; it uses an independently provided Puppeteer installation rather than adding a production dependency.

## The Plating Atelier

The menu now uses authored Three.js culinary miniatures for all eight recipes. These are stylized geometric interpretations, not photogrammetry or downloaded 3D food scans. Dark speckled ceramic, fine brass rings and physical food materials share the editorial palette.

A sticky atelier between philosophy and menu composes a plate as the visitor scrolls: sauce/grains first, then the main ingredient, produce and garnish. Four signature dishes can be selected without leaving the scene. Scrolling back separates them again. Each menu card contains its own matching 3D plate, and selecting it opens a two-column studio with replay, separation, drag rotation and equivalent button controls.

Three.js is dynamically imported near the viewport. Models batch small shapes by material, cap device pixel ratio, skip unchanged assembled frames and suspend drawing when hidden or behind an inert dialog background. Far-offscreen scenes release the canvas, renderer, geometries, textures and environment maps. Photographs preserve the menu and ordering when WebGL is unavailable or lost. Unavailable 3D controls are disabled.

Reduced-motion visitors receive an already assembled plate and no long pinned sequence. Explicit ingredient separation and rotation still work instantly. The 3D runtime follows the renderer lifecycle described in the [official Three.js documentation](https://threejs.org/docs/pages/WebGLRenderer).

Run `scripts/verify-plating.mjs` with `PUPPETEER_MODULE` and optionally `SHOWCASE_URL` / `CHROME_PATH` for scroll, replay, drag, all eight models, keyboard focus, mobile fit, reduced motion, WebGL loss and offscreen disposal checks. Evidence: `docs/plating-review/`.
