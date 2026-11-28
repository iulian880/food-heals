import assert from "node:assert/strict";
import { writeFile, mkdir } from "node:fs/promises";
const { puppeteer } = await import(process.env.PUPPETEER_MODULE);
const browser = await puppeteer.launch({
  headless: true,
  executablePath:
    process.env.CHROME_PATH ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage(),
  checks = [],
  errors = [],
  warnings = [];
const base = process.env.SHOWCASE_URL || "http://127.0.0.1:4173",
  out = "docs/plating-review";
await mkdir(out, { recursive: true });
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "warn") warnings.push(m.text());
});
const check = (name, condition) => {
  assert.ok(condition, name);
  checks.push(name);
};
const waitPlate = async (selector) => {
  await page.waitForSelector(`${selector}[data-state=ready]`, {
    timeout: 20000,
  });
};
const waitProgress = async (selector, min, max) => {
  await page.waitForFunction(
    (s, a, b) => {
      const n = Number(document.querySelector(s)?.dataset.progress);
      return n >= a && n <= b;
    },
    { timeout: 20000 },
    selector,
    min,
    max,
  );
};
const shot = async (name) => {
  await page.waitForFunction(() =>
    [
      ...document.querySelectorAll(
        '.plate-scene[data-state="ready"] .plate-photo-fallback',
      ),
    ].every((element) => Number(getComputedStyle(element).opacity) < 0.01),
  );
  await page.screenshot({
    path: `${out}/${name}.jpg`,
    type: "jpeg",
    quality: 83,
  });
};
const scrollAtelier = async (p) => {
  await page.evaluate((p) => {
    const e = document.querySelector("#atelier");
    scrollTo({
      top: e.offsetTop + p * (e.offsetHeight - innerHeight),
      behavior: "instant",
    });
  }, p);
};
try {
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(base, { waitUntil: "networkidle0" });
  check(
    "3D stays lazy before atelier enters viewport",
    await page.$$eval(".plate-webgl canvas", (els) => els.length === 0),
  );
  await scrollAtelier(0.02);
  await waitPlate(".atelier-stage .plate-scene");
  await waitProgress(".atelier-stage .plate-webgl", 0, 0.05);
  await shot("desktop-exploded");
  await scrollAtelier(0.98);
  await waitProgress(".atelier-stage .plate-webgl", 0.95, 1);
  await shot("desktop-assembled");
  check("Scrolling assembles the plate", true);
  await scrollAtelier(0.02);
  await waitProgress(".atelier-stage .plate-webgl", 0, 0.05);
  check("Reverse scroll separates the ingredients", true);
  await page.click(".atelier-bottom button");
  await waitPlate(".dish-observatory .plate-scene");
  await waitProgress(".dish-observatory .plate-webgl", 0.99, 1);
  check("Click opens a real WebGL studio and assembles", true);
  await shot("desktop-detail");
  await page.click(".observatory-controls button:nth-child(3)");
  await waitProgress(".dish-observatory .plate-webgl", 0, 0.01);
  check("Ingredients control separates geometry", true);
  await page.click(".observatory-controls button:nth-child(2)");
  await waitProgress(".dish-observatory .plate-webgl", 0, 0.15);
  await waitProgress(".dish-observatory .plate-webgl", 0.99, 1);
  check("Replay recomposes sequentially", true);
  const before = await page.$eval(".dish-observatory .plate-webgl", (el) =>
    Number(el.dataset.rotation),
  );
  await page.click(".observatory-controls button:last-child");
  await page.waitForFunction(
    (b) =>
      Number(
        document.querySelector(".dish-observatory .plate-webgl").dataset
          .rotation,
      ) >
      b + 0.35,
    {},
    before,
  );
  check(
    "Keyboard-accessible rotation control changes camera-facing angle",
    true,
  );
  const bounds = await page.$eval(".dish-observatory .plate-webgl", (el) =>
    el.getBoundingClientRect().toJSON(),
  );
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width / 2 + 90,
    bounds.y + bounds.height / 2,
    { steps: 8 },
  );
  await page.mouse.up();
  check(
    "Drag rotation changes orientation",
    await page.$eval(
      ".dish-observatory .plate-webgl",
      (el, b) => Number(el.dataset.rotation) > b + 0.6,
      before,
    ),
  );
  await page.focus(".observatory-close");
  await page.keyboard.down("Shift");
  await page.keyboard.press("Tab");
  await page.keyboard.up("Shift");
  check(
    "Modal focus trap includes new controls and ordering",
    await page.$eval(".dish-order-btn", (el) => el === document.activeElement),
  );
  await page.keyboard.press("Escape");
  check(
    "Escape restores invoking button",
    await page.evaluate(() =>
      document.activeElement.matches(".atelier-bottom button"),
    ),
  );
  await page.click(".menu-more button");
  for (let i = 0; i < 8; i++) {
    await page.evaluate(
      (i) => document.querySelectorAll(".dish-image-button")[i].click(),
      i,
    );
    await waitPlate(".dish-observatory .plate-scene");
    await waitProgress(".dish-observatory .plate-webgl", 0.98, 1);
    const title = await page.$eval("#dish-modal-title", (el) => el.textContent);
    check(
      `Real 3D recipe ${i + 1}: ${title}`,
      await page.$eval(".dish-observatory canvas", (el) => el.width > 0),
    );
    if (i < 3 || i === 7) await shot(`recipe-${i + 1}`);
    await page.keyboard.press("Escape");
  }
  await page.evaluate(() =>
    document.querySelector(".dish-image-button").click(),
  );
  await waitPlate(".dish-observatory .plate-scene");
  await page.click(".dish-order-btn");
  await page.click(".bag-button");
  check(
    "3D inspector still adds to bag",
    await page.$eval("[role=dialog]", (el) =>
      el.textContent.includes("Hokkaido"),
    ),
  );
  await page.keyboard.press("Escape");
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  await page.evaluate(() =>
    document.querySelector(".dish-image-button").click(),
  );
  await waitPlate(".dish-observatory .plate-scene");
  await waitProgress(".dish-observatory .plate-webgl", 1, 1);
  check("Reduced motion starts fully assembled", true);
  await page.click(".observatory-controls button:nth-child(3)");
  await waitProgress(".dish-observatory .plate-webgl", 0, 0);
  check("Reduced motion still supports immediate ingredient inspection", true);
  await page.keyboard.press("Escape");
  await page.emulateMediaFeatures([]);
  for (const width of [390, 320]) {
    await page.setViewport({
      width,
      height: 844,
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    });
    await page.goto(base, { waitUntil: "networkidle0" });
    await page.click(".language-switch button:last-child");
    await scrollAtelier(0.95);
    await waitPlate(".atelier-stage .plate-scene");
    await waitProgress(".atelier-stage .plate-webgl", 0.9, 1);
    if (width === 390) await shot("mobile-atelier");
    check(
      `${width}px Romanian atelier fits`,
      await page.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      ),
    );
    await page.click(".atelier-bottom button");
    await waitPlate(".dish-observatory .plate-scene");
    await waitProgress(".dish-observatory .plate-webgl", 0.98, 1);
    if (width === 390) await shot("mobile-detail");
    check(
      `${width}px studio controls fit`,
      await page.$eval(
        ".observatory-controls",
        (el) => el.scrollWidth <= el.clientWidth + 1,
      ),
    );
    await page.keyboard.press("Escape");
  }
  // Context loss: preserve content and ordering, replace WebGL with photography.
  await page.evaluate(() =>
    document.querySelector(".dish-image-button").click(),
  );
  await waitPlate(".dish-observatory .plate-scene");
  await page.$eval(".dish-observatory canvas", (el) =>
    el.dispatchEvent(new Event("webglcontextlost", { cancelable: true })),
  );
  await page.waitForSelector(
    ".dish-observatory .plate-scene[data-state=fallback]",
  );
  check(
    "Lost WebGL uses photo and disables unavailable 3D controls",
    await page.$eval(".observatory-controls", (el) => el.disabled),
  );
  await shot("mobile-fallback");
  await page.keyboard.press("Escape");
  const noGL = await browser.newPage();
  await noGL.evaluateOnNewDocument(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.startsWith("webgl")
        ? null
        : original.call(this, type, ...args);
    };
  });
  await noGL.goto(base, { waitUntil: "networkidle0" });
  await noGL.evaluate(() =>
    document.querySelector(".dish-image-button").click(),
  );
  await noGL.waitForSelector(
    ".dish-observatory .plate-scene[data-state=fallback]",
  );
  check(
    "Unavailable WebGL gracefully retains full dish details",
    await noGL.$eval("#dish-modal-title", (el) => !!el.textContent),
  );
  await noGL.close();
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForFunction(
    () => document.querySelectorAll(".plate-webgl canvas").length === 0,
  );
  check("Offscreen scenes release WebGL contexts", true);
  check("No page errors", errors.length === 0);
  check(
    "No Three.js warnings",
    warnings.filter((s) => s.includes("THREE.")).length === 0,
  );
  await writeFile(
    `${out}/browser-checks.json`,
    JSON.stringify({ checks, errors, warnings }, null, 2),
  );
  console.log(
    JSON.stringify({ passed: checks.length, errors, warnings }, null, 2),
  );
} finally {
  await browser.close();
}
