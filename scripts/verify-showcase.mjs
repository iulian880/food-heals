// Browser QA without adding a runtime dependency. Set PUPPETEER_MODULE when
// using an existing browser harness; otherwise install puppeteer separately.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const module = await import(process.env.PUPPETEER_MODULE || "puppeteer");
const puppeteer = module.puppeteer || module.default;
const browser = await puppeteer.launch({
  headless: true,
  executablePath:
    process.env.CHROME_PATH ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const base = process.env.SHOWCASE_URL || "http://127.0.0.1:5173";
const out = "docs/design-review";
await mkdir(out, { recursive: true });
const results = { viewports: [], checks: [], errors: [] };
const page = await browser.newPage();
page.on("pageerror", (error) => results.errors.push(error.message));
const settle = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1250));
};
const check = (name, value) => {
  assert.ok(value, name);
  results.checks.push(name);
};
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [320, 740],
    [768, 1024],
  ]) {
    await page.setViewport({
      width,
      height,
      deviceScaleFactor: 1,
      isMobile: width < 600,
      hasTouch: width < 600,
    });
    await page.goto(base, { waitUntil: "networkidle0" });
    await settle();
    for (const lang of ["en", "ro"]) {
      await page.click(
        `.language-switch button:nth-child(${lang === "en" ? 1 : 2})`,
      );
      await settle();
      const layout = await page.evaluate(() => ({
        width: innerWidth,
        scroll: document.documentElement.scrollWidth,
        overflow: [...document.querySelectorAll("h1,h2,h3,.header-actions")]
          .filter((e) => {
            const range = document.createRange();
            range.selectNodeContents(e);
            const bounds = range.getBoundingClientRect();
            return bounds.right > innerWidth + 2 || bounds.left < -2;
          })
          .map((e) => e.textContent),
        imageLoaded: document.querySelector(".hero-image").naturalWidth > 0,
      }));
      check(
        `${width}px ${lang}: no horizontal or heading overflow`,
        layout.width === layout.scroll && layout.overflow.length === 0,
      );
      check(`${width}px ${lang}: hero image loaded`, layout.imageLoaded);
      results.viewports.push({
        viewport: `${width}x${height}`,
        lang,
        ...layout,
      });
      if (width === 1440 || width === 390)
        await page.screenshot({
          path: `${out}/${width}-${lang}-hero.jpg`,
          type: "jpeg",
          quality: 78,
        });
    }
  }
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  await page.goto(base, { waitUntil: "networkidle0" });
  const motion = await page.evaluate(() => ({
    matches: matchMedia("(prefers-reduced-motion: reduce)").matches,
    animations: document.getAnimations().length,
    transform: getComputedStyle(document.querySelector(".hero-image-wrap"))
      .transform,
    visible: [...document.querySelectorAll("[data-reveal]")].every(
      (el) => getComputedStyle(el).opacity === "1",
    ),
  }));
  check(
    "Reduced motion: no active animations; content visible",
    motion.matches &&
      motion.animations === 0 &&
      motion.visible &&
      motion.transform === "none",
  );
  results.reducedMotion = motion;
  await page.click(".language-switch button:first-child");
  await page.click(".bag-button");
  check(
    "Empty bag recovery is visible",
    await page.$eval('[role="dialog"]', (el) =>
      el.textContent.includes("Your bag is waiting"),
    ),
  );
  await page.keyboard.press("Escape");
  check(
    "Escape restores focus",
    await page.evaluate(() => document.activeElement.matches(".bag-button")),
  );
  await page.click(".menu-filters button:nth-child(2)");
  check(
    "Dietary filtering",
    await page.$$eval(".editorial-dish", (els) => els.length > 0 && els.length < 22),
  );
  await page.click(".menu-filters button:first-child");
  await page.click(".menu-more button");
  check(
    "Full menu expansion",
    await page.$$eval(".editorial-dish", (els) => els.length === 22),
  );
  await page.click(".dish-image-button");
  await page.keyboard.down("Shift");
  await page.keyboard.press("Tab");
  await page.keyboard.up("Shift");
  check(
    "Modal focus wraps backwards",
    await page.evaluate(() => {
      const buttons = [...document.querySelectorAll("[role=dialog] button")];
      return document.activeElement === buttons.at(-1);
    }),
  );
  await page.keyboard.press("Tab");
  check(
    "Modal focus wraps forwards",
    await page.evaluate(
      () =>
        document.activeElement ===
        document.querySelector("[role=dialog] button"),
    ),
  );
  await page.evaluate(() =>
    [...document.querySelectorAll("[role=dialog] button")].at(-1).click(),
  );
  await page.waitForSelector("[role=dialog]", { hidden: true });
  await page.click(".bag-button");
  check(
    "Selected dish reaches the bag",
    await page.$eval("[role=dialog]", (el) =>
      el.textContent.includes("Charred Wild Salmon"),
    ),
  );
  await page.evaluate(() =>
    [...document.querySelectorAll("[role=dialog] button")]
      .find((el) => el.textContent.includes("Place Preview"))
      .click(),
  );
  await page.waitForFunction(() =>
    document
      .querySelector("[role=dialog]")
      .textContent.includes("Ticket Printed"),
  );
  check("Preview checkout confirmation", true);
  await page.keyboard.press("Escape");
  await page.click(".zone-list button:nth-child(3)");
  await page.waitForFunction(
    () => document.querySelector("#contact-zone").value === "dumbravita",
  );
  check(
    "Zone sync reaches concierge",
    await page.$eval("#contact-zone", (el) => el.value === "dumbravita"),
  );
  await page.click("#concierge button[type=submit]");
  check(
    "Invalid form exposes three associated errors",
    await page.$$eval("[aria-invalid=true]", (els) => els.length === 3),
  );
  await page.type("#contact-name", "Test Guest");
  await page.type("#contact-email", "guest@example.com");
  await page.type("#contact-message", "A question about the seasonal menu.");
  await page.click("#concierge button[type=submit]");
  await page.waitForSelector(".form-success");
  check(
    "Valid form transparently confirms local preview",
    await page.$eval(".form-success", (el) =>
      el.textContent.includes("No external email"),
    ),
  );
  await page.screenshot({
    path: `${out}/form-success.jpg`,
    type: "jpeg",
    quality: 78,
  });
  // Simulate a missing image, then verify the fallback preserves its space.
  await page.evaluate(() => {
    const img = document.querySelector(".dish-image-button img");
    img.dispatchEvent(new Event("error"));
  });
  await page.waitForSelector(".dish-image-button .image-fallback");
  check(
    "Partial image failure has named, dimensioned fallback",
    await page.$eval(
      ".dish-image-button .image-fallback",
      (el) =>
        !!el.getAttribute("aria-label") &&
        el.getBoundingClientRect().height > 100,
    ),
  );
  await page.reload({ waitUntil: "networkidle0" });
  for (const id of [
    "philosophy",
    "menu",
    "ritual",
    "zones",
    "plans",
    "concierge",
  ]) {
    await page.$eval(`#${id}`, (el) =>
      el.scrollIntoView({ behavior: "instant" }),
    );
    await page.waitForFunction(
      (id) =>
        [...document.querySelectorAll(`#${id} img`)].every(
          (img) => img.complete && img.naturalWidth > 0,
        ),
      {},
      id,
    );
    await page.screenshot({
      path: `${out}/desktop-${id}.jpg`,
      type: "jpeg",
      quality: 78,
    });
  }
  await page.setViewport({
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  await page.goto(base, { waitUntil: "networkidle0" });
  await page.click(".mobile-menu-toggle");
  check(
    "Mobile navigation makes background inert",
    await page.$eval("main", (el) => el.inert),
  );
  await page.keyboard.press("Escape");
  check(
    "Mobile navigation restores background",
    await page.$eval("main", (el) => !el.inert),
  );
  for (const id of ["menu", "zones", "plans", "concierge"]) {
    await page.$eval(`#${id}`, (el) =>
      el.scrollIntoView({ behavior: "instant" }),
    );
    await page.waitForFunction(
      (id) =>
        [...document.querySelectorAll(`#${id} img`)].every(
          (img) => img.complete && img.naturalWidth > 0,
        ),
      {},
      id,
    );
    await page.screenshot({
      path: `${out}/mobile-${id}.jpg`,
      type: "jpeg",
      quality: 78,
    });
  }
  check("No JavaScript errors", results.errors.length === 0);
  await writeFile(
    `${out}/browser-checks.json`,
    JSON.stringify(results, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        checks: results.checks.length,
        viewports: results.viewports.length,
        errors: results.errors,
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
