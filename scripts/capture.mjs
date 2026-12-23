import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
await fs.mkdir('docs/screenshots', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await page.goto('http://localhost:3001/'); await page.locator('.swiper-initialized').first().waitFor(); await page.evaluate(async () => { await document.fonts.ready; const images = [...document.images]; images.forEach(img => { img.loading = 'eager'; }); await Promise.all(images.map(img => img.decode().catch(() => {}))); });
  await page.screenshot({ path: 'docs/screenshots/review-desktop.png', fullPage: true });
  await page.locator('#ecosystem').scrollIntoViewIfNeeded(); await page.screenshot({ path: 'docs/screenshots/ecosystem-desktop.png' });
  await page.locator('#work').scrollIntoViewIfNeeded(); await page.screenshot({ path: 'docs/screenshots/portfolio-desktop.png' });
  await page.setViewportSize({ width: 390, height: 844 }); await page.evaluate(() => window.scrollTo(0,0)); await page.screenshot({ path: 'docs/screenshots/review-mobile.png', fullPage: true });
  await page.locator('#ecosystem').scrollIntoViewIfNeeded(); await page.screenshot({ path: 'docs/screenshots/ecosystem-mobile.png' });
  await page.locator('#work').scrollIntoViewIfNeeded(); await page.screenshot({ path: 'docs/screenshots/portfolio-mobile.png' });
} finally { await browser.close(); }
