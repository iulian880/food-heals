<div align="center">

# food \* heals

**Good food. A little wild.**
*Bilingual (EN / RO) editorial culinary showcase & daily nutrition subscription platform for Timișoara and surrounding neighbourhoods.*

[![Deploy food-heals](https://github.com/iulian880/food-heals/actions/workflows/deploy.yml/badge.svg)](https://github.com/iulian880/food-heals/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-iulian880.github.io%2Ffood--heals-E5CC8D?style=flat&labelColor=20251D)](https://iulian880.github.io/food-heals/)
![React 19](https://img.shields.io/badge/React-19.1-61DAFB?style=flat&labelColor=20251D&logo=react&logoColor=white)
![TypeScript 5.8](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&labelColor=20251D&logo=typescript&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat&labelColor=20251D&logo=tailwindcss&logoColor=white)
![GSAP 3.13](https://img.shields.io/badge/Motion-GSAP%20%2B%20ScrollTrigger-88CE02?style=flat&labelColor=20251D)
![Lighthouse](https://img.shields.io/badge/Lighthouse-A11y%20100%20%7C%20Best%20100%20%7C%20SEO%20100-238636?style=flat&labelColor=20251D)

<br />

<a href="https://iulian880.github.io/food-heals/">
  <img src="docs/design-review/1440-en-hero.jpg" alt="food-heals — Good food. A little wild. (English Desktop Hero)" width="100%" />
</a>

**[Explore the Live Experience ↗](https://iulian880.github.io/food-heals/)** · **[Art Direction (`DESIGN.md`)](DESIGN.md)** · **[Product Spec (`PRODUCT.md`)](PRODUCT.md)**

</div>

---

## Overview

**food-heals** is a contemporary European restaurant editorial and zero-backend interactive ordering storefront built with **React 19**, **TypeScript 5.8**, **Vite 6**, **Tailwind CSS v4**, and **GSAP / ScrollTrigger**.

Designed around cinematic food photography, self-hosted editorial typography (`STIX Two Text`, `Onest`, `JetBrains Mono`), and orchestrated scroll-linked motion, the site delivers **co-equal English and Romanian parity** with instant zero-reload language and currency (`EUR` / `lei`) switching — with **zero external font or image network requests**.

---

## Interface Gallery

### Bilingual Editorial Hero (`EN` / `RO`)

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://iulian880.github.io/food-heals/">
        <img src="docs/design-review/1440-en-hero.jpg" alt="food-heals English Hero" width="100%" />
      </a>
      <br />
      <sub><strong>English Edition</strong> — Full-viewport photographic opening, masked two-line serif title, rotating seal &amp; direct menu CTA</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://iulian880.github.io/food-heals/">
        <img src="docs/design-review/1440-ro-hero.jpg" alt="food-heals Romanian Hero" width="100%" />
      </a>
      <br />
      <sub><strong>Romanian Edition (<code>RO</code>)</strong> — Zero-reload toggle with full Romanian diacritics (<code>ă â î ș ț</code>) &amp; localized copy</sub>
    </td>
  </tr>
</table>

### Editorial Story, Kitchen Craft, Delivery Zones & Meal Rituals

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/design-review/desktop-philosophy.jpg" alt="Philosophy & Botanical Harvest" width="100%" />
      <br />
      <sub><strong>01 / Philosophy</strong> — Botanical margin annotation, scroll-highlighted statement &amp; panoramic harvest photography</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/design-review/desktop-ritual.jpg" alt="Monochrome Kitchen Craft" width="100%" />
      <br />
      <sub><strong>03 / The Art of Caring</strong> — Full-bleed monochrome kitchen photography with scroll-linked depth &amp; culinary manifesto</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/design-review/desktop-zones.jpg" alt="5 Synchronized Timișoara Delivery Zones" width="100%" />
      <br />
      <sub><strong>04 / Around the Neighbourhood</strong> — Interactive 5-zone sync (<em>Timișoara, Giroc, Dumbrăvița, Moșnița, Ghiroda</em>) linked to the bag &amp; concierge form</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/design-review/desktop-plans.jpg" alt="Daily Ritual Meal Subscriptions" width="100%" />
      <br />
      <sub><strong>05 / Your Daily Ritual</strong> — Monthly / weekly toggle across <em>Tasting Pass</em>, <em>Workweek Rhythm</em> &amp; <em>Daily Ritual</em> plans</sub>
    </td>
  </tr>
</table>

<details>
  <summary><strong>View Concierge Inquiry Form &amp; Mobile Responsive Layouts (<code>390×844</code>)</strong></summary>
  <br />
  <p align="center">
    <img src="docs/design-review/desktop-concierge.jpg" alt="Concierge Inquiry Form" width="88%" />
    <br />
    <sub><strong>06 / Concierge Form</strong> — Neighbourhood-synced inquiry form with accessible inline validation &amp; transparent showcase confirmation</sub>
  </p>
  <br />
  <table>
    <tr>
      <td width="33%" align="center" valign="top">
        <img src="docs/design-review/390-en-hero.jpg" alt="Mobile Hero EN (390px)" width="100%" />
        <br />
        <sub><strong>Mobile Hero (<code>EN</code>)</strong> · <code>390×844</code></sub>
      </td>
      <td width="33%" align="center" valign="top">
        <img src="docs/design-review/390-ro-hero.jpg" alt="Mobile Hero RO (390px)" width="100%" />
        <br />
        <sub><strong>Mobile Hero (<code>RO</code>)</strong> · <code>390×844</code></sub>
      </td>
      <td width="33%" align="center" valign="top">
        <img src="docs/design-review/mobile-plans.jpg" alt="Mobile Meal Plans (390px)" width="100%" />
        <br />
        <sub><strong>Mobile Meal Rituals</strong> · single-column flow</sub>
      </td>
    </tr>
  </table>
</details>

---

## Key Features & Engineering Highlights

| Pillar | Implementation |
| :--- | :--- |
| **Co-Equal Bilingual Parity (`EN` / `RO`)** | Instant language & currency (`EUR` / `lei`) switching across every heading, dish card, nutritional ledger, delivery zone, modal, bag drawer, and validation message — with full Latin-Extended diacritic glyphs self-hosted in `src/assets/fonts/`. |
| **Complete 22-Creation Seasonal Menu** | Five structured courses in `HarvestMenu.tsx` — **8 Seasonal Plates**, **4 Starters & Crudo**, **5 Botanical Drinks & Elixirs**, **4 House-Made Sauces & Oils**, and **1 Signature Botanical Sweet** — with dietary filters, expandable allergen-exclusion chips (*Gluten-free, Dairy-free, Nut-free, Soy-free, Fish-free*), local saved favourites, and sorting. |
| **Interactive Tasting Curator & Chef Pairings** | `TastingCurator.tsx` pairs a centrepiece plate, house sauce, and botanical elixir (+ sweet close) by mood & dietary style with live nutritional totals and an automatic **10% Tasting Flight Harmony** privilege; `DishDetailModal.tsx` also surfaces one-click **Chef Recommends Pairing With** cards. |
| **Kinetic Fly-to-Bag & Floating Tasting Bar** | `CartMotionLayer.tsx` launches a parabolic GSAP Bézier food medallion with golden sparkles straight into the header Bag icon on every add, followed by an impact shockwave ring, pairing-aware editorial toast, and a floating glassmorphic **Tasting Bar** showing live kcal & protein totals. |
| **Refined Kitchen Bag & Pass Ticket** | `BagDrawer.tsx` includes an animated free thermal delivery progress bar, real-time proportional macro ledger, smart *"Complete Your Table"* missing-course upsells, automatic 10% Tasting Flight Harmony calculation, and an animated `#FH-xxx` Kitchen Pass Ticket checkout preview. |
| **5-Zone Metropolitan Sync** | Selecting any neighbourhood (*Timișoara, Giroc, Dumbrăvița, Moșnița, Ghiroda*) in `DeliveryZones.tsx` transitions the editorial zone photography and automatically synchronizes both the Bag Drawer and the Concierge inquiry form. |
| **Orchestrated Motion & Reduced Motion** | `GSAP 3.13 + ScrollTrigger` (`useExperienceMotion.ts`) drives masked headline entrances, subtle hero zoom, image parallax, word-color reveals, and magnetic fine-pointer cues — cleanly disabled under `prefers-reduced-motion: reduce` while keeping all content visible and interactive. |
| **WCAG AA Accessibility & Focus Craft** | Custom `useDialogFocus.ts` hook locks background scrolling, applies `inert` to background trees, traps Tab/Shift+Tab focus inside modals/drawers, closes on `Escape`, restores focus to the invoking control, and announces quantity updates via polite ARIA live regions. |
| **Zero External Assets** | All WOFF2 fonts and curated photography live locally in the bundle with relative asset paths supporting GitHub Pages subdirectory deployment. |

---

## Art Direction & Design System

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Midnight Olive** | `#20251D` | Photographic hero canvas, navigation bar & featured subscription tier |
| **Warm Paper** | `#F1EEE5` | Primary editorial reading surface |
| **Soft Limestone** | `#E8E6DA` | Secondary cards, menus & structured ledgers |
| **Garden Sage** | `#DFE2D2` | Subtle organic accents & section cadence |
| **Butter Gold** | `#E5CC8D` | Highlight italic typography, primary CTA & botanical marks |

- **Display Serif:** `STIX Two Text` (self-hosted WOFF2, Latin + Latin-Ext)
- **Body Sans:** `Onest` (self-hosted WOFF2, Latin + Latin-Ext)
- **Tabular Mono:** `JetBrains Mono` (nutritional macros, coordinates & dish indices)

Full design specification: [`DESIGN.md`](DESIGN.md)

---

## Verification & Lighthouse Audits

Verified across desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844` & `320×740`) viewports in both **EN** and **RO** via [`scripts/verify-showcase.mjs`](scripts/verify-showcase.mjs):

| Audit (`docs/design-review/`) | Desktop | Mobile |
| :--- | :---: | :---: |
| **Lighthouse Accessibility** | **100** | **100** |
| **Lighthouse Best Practices** | **100** | **100** |
| **Lighthouse SEO** | **100** | **100** |
| **Zero Overflow (`320px`–`1440px`, EN & RO)** | Pass | Pass |
| **Keyboard Focus Trap, `Escape` & `inert` Isolation** | Pass | Pass |
| **`prefers-reduced-motion: reduce` Parity** | Pass | Pass |

---

## Project Structure

```text
food-heals/
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD (Node 22)
├── docs/design-review/            # Verified desktop/mobile screenshots & Lighthouse JSONs
├── public/assets/                 # Self-hosted hero, dish & Timișoara zone photography
├── scripts/verify-showcase.mjs    # Automated EN/RO browser, focus, form & motion verifier
├── src/
│   ├── assets/fonts/              # Self-hosted WOFF2 fonts (STIX Two Text, Onest, JetBrains Mono)
│   ├── components/                # Hero, Philosophy, HarvestMenu, DishDetailModal, CulinaryRitual,
│   │                              # DeliveryZones, SubscriptionLedger, BagDrawer, Concierge, Footer
│   ├── data/content.ts            # Strongly-typed bilingual EN/RO content, dishes, zones & plans
│   └── hooks/                     # useDialogFocus.ts (a11y modal/drawer), useExperienceMotion.ts (GSAP)
├── DESIGN.md                      # Art direction, typography & motion specification
└── PRODUCT.md                     # Product scope & interactive flows
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Type-check & build production bundle
npm run build

# 4. Preview production build locally
npm run preview
```

### Browser Verification Harness

`scripts/verify-showcase.mjs` validates EN/RO layouts, menu/bag interactions, keyboard focus restoration, form validation, image fallback handling, and reduced-motion behavior using an external Puppeteer + Chrome installation:

```bash
PUPPETEER_MODULE=/absolute/path/to/puppeteer-module.js \
CHROME_PATH=/absolute/path/to/chrome \
node scripts/verify-showcase.mjs
```

---

<div align="center">

<sub>Showcase project — forms stay local in the browser and no payments are processed. Built by <a href="https://github.com/iulian880"><strong>Iulian Petcu</strong></a>.</sub>

</div>
