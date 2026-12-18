import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import * as chromeLauncher from 'chrome-launcher';
import fs from 'node:fs/promises';
const url = process.argv[2] || 'http://localhost:3100';
await fs.mkdir('docs/audits', { recursive: true });
const reports = [];
for (const mode of ['desktop', 'mobile']) {
  const chrome = await chromeLauncher.launch({ chromePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', chromeFlags: ['--headless', '--disable-gpu', '--no-sandbox'] });
  try {
    const result = await lighthouse(url, { port: chrome.port, output: ['html', 'json'], logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, mode === 'desktop' ? desktopConfig : undefined);
    if (!result) throw new Error('No Lighthouse report');
    await fs.writeFile(`docs/audits/lighthouse-${mode}.html`, result.report[0]);
    await fs.writeFile(`docs/audits/lighthouse-${mode}.json`, result.report[1]);
    const { lhr } = result;
    const summary = { mode, time: lhr.fetchTime, scores: Object.fromEntries(Object.entries(lhr.categories).map(([key, category]) => [key, Math.round(category.score * 100)])), lcp: lhr.audits['largest-contentful-paint'].numericValue, cls: lhr.audits['cumulative-layout-shift'].numericValue, tbt: lhr.audits['total-blocking-time'].numericValue, issues: Object.entries(lhr.audits).filter(([, a]) => a.score !== null && a.score < 1 && a.scoreDisplayMode !== 'informative').map(([id, a]) => ({ id, title: a.title, score: a.score, details: a.displayValue })) };
    reports.push(summary); console.log(JSON.stringify(summary, null, 2));
  } finally { await chrome.kill(); }
}
await fs.writeFile('docs/audits/summary.json', JSON.stringify(reports, null, 2));
