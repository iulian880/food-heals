# food-heals

## Purpose

A bilingual English/Romanian restaurant showcase for a seasonal culinary concept rooted in Timișoara. The primary visitor journey is to explore a complete seasonal menu (plates, starters, cold-pressed botanical drinks, house-made sauces, and botanical sweets), inspect a creation with chef pairings, curate a custom tasting flight, and assemble a preview order. The site also introduces the philosophy and kitchen, explores nearby delivery areas, presents meal plans, and accepts a locally validated inquiry.

## Audience and voice

People who care about thoughtful food, including Romanian locals and English-speaking visitors. Confident, sensory hospitality: seasonal ingredients, careful preparation, and the pleasure of eating well. The presentation puts gastronomy before nutritional detail.

## Capabilities

- Instant EN/RO switching with localized prices and accessibility labels; language choice persists locally.
- Complete 22-creation seasonal menu across 5 structured courses:
  - 8 Seasonal Plates & Harvest Mains
  - 4 Starters & Small Plates
  - 5 Botanical Drinks, Cold-Pressed Elixirs & Living Kombucha
  - 4 House-Made Sauces & Cold-Infused Oils
  - 1 Signature Botanical Sweet
- Course tabs, dietary filters, expandable allergen-exclusion chips (Gluten-free, Dairy-free, Nut-free, Soy-free, Fish-free), local favourite saving, and sorting.
- Dish inspector with tasting notes, ingredients, nutrition ledger, allergens, farm provenance, and interactive Chef Pairing recommendations.
- Interactive **Tasting Curator**: pairs a Plate/Starter + House Sauce + Botanical Elixir (+ Sweet Close) by mood & diet with automatic 10% Tasting Flight Harmony privilege.
- Kinetic cart experience: parabolic GSAP fly-to-bag medallion animation with golden sparkles, bag impact spring & shockwave ring, pairing-aware editorial toast, and a floating glassmorphic tasting dock showing live macros.
- Empty-by-default interactive Kitchen Bag drawer with animated free thermal delivery progress bar, live macro balance ledger, smart "Complete Your Table" upsells, automatic 10% Tasting Flight Harmony calculation, and an animated Kitchen Pass Ticket preview checkout.
- Monthly/weekly plan selection.
- Timișoara, Giroc, Dumbrăvița, Moșnița, and Ghiroda coverage; selections sync with the bag and concierge.
- Editorial table notes strip (clearly labeled illustrative) + labeled inquiry form with associated errors and explicit local-preview confirmation.

## Boundaries

This is a showcase, not an operational restaurant backend. Menus, prices, provenance, nutrition, delivery estimates, and plans are illustrative concept content. No payment is collected and no inquiry is sent externally. The editorial food, drink, and sauce photography includes bespoke AI-generated concept art.

## Design and engineering

React 19, TypeScript, Vite, Tailwind CSS v4, and GSAP/ScrollTrigger. Local self-hosted fonts and images, relative asset URLs, static GitHub Pages production deployment. The design system and motion behavior are described in `DESIGN.md`.

Keyboard-accessible overlays, focus restoration, visible focus, responsive layouts, and reduced-motion support are part of the experience. Browser evidence is recorded in `docs/design-review/`.
