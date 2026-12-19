import { chromium } from 'playwright-core';
import { preview } from 'vite';
import assert from 'node:assert/strict';

const server = await preview({ preview: { host: '127.0.0.1', port: 4173 } });
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome' });
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(20000);
    try {
      await page.goto(server.resolvedUrls.local[0]);
      const language = (code) => page.locator('.language-switch button[data-lang="' + code + '"]:visible').first().click();
      await language('en');
      const first = page.locator('.editorial-dish').first();
      const image = await first.locator('.dish-image-button img').getAttribute('src');
      await first.locator('.dish-add').click();
      const dialog = page.getByRole('dialog');
      for (const code of ['en', 'ro', 'en']) {
        await language(code);
        await page.locator('html[lang="' + code + '"]').waitFor();
        const label = await page.locator('.editorial-dish.is-in-bag .dish-image-button img').getAttribute('alt');
        await page.locator('.bag-button:visible').first().click();
        const item = dialog.locator('.bag-item-row');
        await item.waitFor();
        assert.equal(await item.count(), 1);
        assert.equal(await item.locator('h3').textContent(), label);
        assert.equal(await item.locator('img').getAttribute('src'), image);
        assert.equal(await item.locator('button + span').innerText(), '1');
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'hidden' });
      }
      console.log(width, 'px: one item preserved across English, Romanian and English');
    } finally { await page.close(); }
  }
} finally {
  await browser?.close();
  await server.close();
}
