import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
await fs.mkdir('docs/audits', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
try {
  for (const [route, width] of [['/', 1440], ['/', 390], ['/contact', 390], ['/services', 320], ['/ecosystem', 1440]]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(`http://localhost:3001${route}`); await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    results.push({ route, width, violations: result.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })), passes: result.passes.length });
    await context.close();
  }
} finally { await browser.close(); }
await fs.writeFile('docs/audits/accessibility.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
