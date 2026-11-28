# food-heals

## Purpose

A bilingual English/Romanian restaurant showcase for a seasonal culinary concept rooted in Timișoara. The primary visitor journey is to discover the food, inspect a plate and assemble a preview order. The site also introduces the philosophy and kitchen, explores nearby delivery areas, presents meal plans and accepts a locally validated inquiry.

## Audience and voice

People who care about thoughtful food, including Romanian locals and English-speaking visitors. Confident, sensory hospitality: seasonal ingredients, careful preparation and the pleasure of eating well. The presentation puts gastronomy before nutritional detail.

## Capabilities

- Instant EN/RO switching with localized prices and accessibility labels; language choice persists locally.
- Eight seasonal dishes, plant-led/protein/light meal filters, chef/protein/calorie sorting, three-plate initial selection and full-menu expansion.
- Dish inspector with ingredients, nutrition, allergens and quantity selection.
- Empty-by-default interactive bag, quantity changes, meal-plan selection and local preview checkout.
- Monthly/weekly plan selection.
- Timișoara, Giroc, Dumbrăvița, Moșnița and Ghiroda coverage; selections sync with the bag and concierge.
- Labeled inquiry form with associated errors and explicit local-preview confirmation.

## Boundaries

This is a showcase, not an operational restaurant backend. Menus, prices, provenance, nutrition, delivery estimates and plans are illustrative concept content. No payment is collected and no inquiry is sent externally. No invented awards, verified customer reviews or live order counters are displayed. The hero photograph is AI-generated editorial artwork.

## Design and engineering

React, TypeScript, Vite, Tailwind CSS and GSAP/ScrollTrigger. Local fonts and images, relative asset URLs, static production deployment. The design system and motion behavior are described in `DESIGN.md`.

Keyboard-accessible overlays, focus restoration, visible focus, responsive layouts and reduced-motion support are part of the experience. Browser evidence is recorded in `docs/design-review/`.

## 3D discovery

Scroll-driven ingredient assembly, eight authored 3D plate miniatures and an interactive dish studio extend the discovery journey. Replay, separation and drag/button rotation work alongside the existing ingredients, allergens and ordering. Reduced motion uses immediate transitions; unavailable WebGL falls back to the existing food photography. No external model provider or paid runtime is used.
