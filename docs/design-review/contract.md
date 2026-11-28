# Food-heals — A little wild

Product: bilingual restaurant showcase with a seasonal menu, dish details, preview ordering, meal plans, delivery coverage and a local inquiry preview.
Primary action: explore the menu, inspect a dish and add it to the bag.
Reference: local food photography, existing bilingual dish data and the working preview flows. Preserve food-heals branding and truthful showcase semantics.

Direction: contemporary European culinary editorial; warm ivory, midnight olive, butter gold and burnt terracotta. A cinematic photography-led hero, oversized serif/italic typography, generous asymmetric layouts, fine rules and restrained botanical linework.

Hierarchy: hero → philosophy → seasonal menu → kitchen craft → delivery → plans → concierge → typographic footer.
Motion: choreographed masked entrance; scroll-linked image parallax, word color progression and section reveals; magnetic pointer interactions; animated menu and gallery transitions. Native scrolling, no forced loading screen, no automatic carousel. Reduced motion removes all scroll-linked and continuous motion.

Target viewports: 1440x900, 390x844. Additional narrow check: 320x740.
Accessibility: semantic regions, keyboard-operated filters and navigation, modal focus trap/return and Escape, visible focus, labeled forms, localized validation, no horizontal document overflow.

States: images reserve dimensions while loading; empty bag has menu recovery; invalid inquiry has associated errors; valid inquiry and checkout explicitly confirm local preview only; dietary filters show matching dishes; image failure uses a visible fallback; permission is not applicable (no external submissions, payments or protected APIs).

## Plating Atelier / 3D extension

Real geometry, authored procedural culinary miniatures for all eight plates. Scroll assembles ingredient groups in sequence; a sticky dark-green atelier offers four signature plates, with a matching 3D view in every menu card. Clicking a plate opens a studio with automatic assembly, replay, ingredient separation, drag rotation and keyboard-accessible rotate buttons. Existing ingredients, allergen information and ordering remain available.
Targets: 1440x900 and 390x844, additional 320px fit check. No external model/media service. Three.js dynamically loaded near the viewport, capped pixel density, geometry batched by material, scene disposal outside viewport, pause when hidden/inert, photographic fallback on unavailable/lost WebGL. Reduced motion renders an assembled plate immediately and removes the pinned scroll sequence. Artwork is an illustrative 3D interpretation, not a photogrammetric scan.
