# Food Heals

A bilingual meal delivery storefront for Timișoara and nearby towns. Explore dishes, nutrition and delivery options in English or Romanian.

[Live demo](https://iulian880.github.io/food-heals/) · [Product brief](PRODUCT.md) · [Design system](DESIGN.md)

![English storefront with meal selection](docs/design-review/1440-en-hero.jpg)

## Try the demo

- Switch between English and Romanian and compare prices in euros and lei.
- Filter the menu by dietary preference and open a dish to inspect its nutritional values.
- Add dishes to the bag and explore the five [delivery zones](docs/design-review/desktop-zones.jpg).

Forms stay in the browser. The demo does not place orders or process payments.

## Implementation

React and TypeScript power the interface. Vite builds the site, Tailwind CSS handles styling and GSAP coordinates motion. The [content module](src/data/content.ts) contains the bilingual copy and menu data.

## Local development

Use Node.js 22 and npm, matching the GitHub Pages workflow. From a checkout of this repository, run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To preview the production build locally, run

```sh
npm run build
npm run preview
```

The build writes static files to `dist/`. The [Pages workflow](.github/workflows/deploy.yml) builds and deploys pushes to `master`.

## Browser checks

After `npm run build`, run `CHROME_PATH=/path/to/chrome npm test`. This opens the production build at two viewport widths, adds one dish and switches languages twice. It checks the item name and quantity after every switch. GitHub Pages runs the check before deployment.

The [verification script](scripts/verify-showcase.mjs) uses a separate Puppeteer installation and Chrome. Start the development server first. In a second terminal, set the paths for your machine and use the URL printed by Vite.

```sh
PUPPETEER_MODULE=/path/to/puppeteer/entry.js \
CHROME_PATH=/path/to/chrome \
SHOWCASE_URL=http://127.0.0.1:5173 \
node scripts/verify-showcase.mjs
```

The script writes results and screenshots under [docs/design-review](docs/design-review). Review changes before committing. The saved Lighthouse reports for [desktop](docs/design-review/lighthouse-desktop.json) and [mobile](docs/design-review/lighthouse-mobile.json) describe local builds at the time of measurement.
