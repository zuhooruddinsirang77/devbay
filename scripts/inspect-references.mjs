import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
await fs.mkdir('docs/references', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
try {
  for (const [name, url] of [['switch', 'https://switch.com.pk/'], ['planet-beyond', 'https://planetbeyond.co.uk/']]) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, ignoreHTTPSErrors: true });
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForTimeout(4000);
      await page.screenshot({ path: `docs/references/${name}-desktop.png` });
      const headings = await page.locator('h1,h2,h3').allTextContents();
      await page.evaluate(() => window.scrollTo(0, innerHeight * 2)); await page.waitForTimeout(1200);
      await page.screenshot({ path: `docs/references/${name}-scroll.png` });
      await page.setViewportSize({ width: 390, height: 844 }); await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(1000);
      await page.screenshot({ path: `docs/references/${name}-mobile.png` });
      results.push({ name, status: 'rendered', headings: headings.map(h => h.trim()).filter(Boolean) });
    } catch (error) { results.push({ name, status: 'unavailable', error: String(error) }); }
    await page.close();
  }
} finally { await browser.close(); }
await fs.writeFile('docs/references/results.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
