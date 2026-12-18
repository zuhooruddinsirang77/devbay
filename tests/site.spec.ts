import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
const routes = ['/', '/about', '/services', '/services/ai-agents', '/work', '/work/sadapay', '/ecosystem', '/careers', '/contact', '/privacy', '/terms'];
const calm = (page: Page) => page.emulateMedia({ reducedMotion: 'reduce' });

for (const width of widths) {
  test(`homepage fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 }); await calm(page);
    const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto('/'); await page.locator('.dbh .swiper-initialized').waitFor();
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await expect(page.locator('.dbh .swiper-slide-active .dbh-actions')).toBeInViewport();
    await expect(page.locator('.header')).toHaveAttribute('inert', '');
    expect(errors).toEqual([]);
  });
  // The header is `position: fixed`, so a control pushed off its edge never shows up as page overflow. Check the controls themselves.
  test(`header controls stay on screen at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 }); await page.goto('/about');
    const off = await page.locator('.header').evaluate(h => [...h.querySelectorAll('a, button')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.left < 0 || r.right > innerWidth); }).map(e => e.getAttribute('aria-label') || e.textContent));
    expect(off).toEqual([]);
    if (width < 1024) await expect(page.getByRole('button', { name: 'Open navigation' })).toBeInViewport({ ratio: 1 });
    else await expect(page.locator('.header nav').getByRole('link', { name: 'Portfolio' })).toBeInViewport({ ratio: 1 });
  });
}

test('every page renders with one main heading; an unknown route is a real 404', async ({ page }) => {
  for (const route of routes) {
    const response = await page.goto(route); expect(response?.status(), route).toBe(200);
    expect(await page.title(), route).toContain('DevBay');
    await expect(page.getByRole('heading', { level: 1 }), route).toHaveCount(1);
  }
  expect((await page.goto('/does-not-exist'))?.status()).toBe(404);
});

for (const theme of ['dark', 'light']) {
  test(`no accessibility violations in the ${theme} theme`, async ({ page }) => {
    test.setTimeout(180000); await calm(page);
    await page.addInitScript(t => localStorage.setItem('devbay-theme', t), theme);
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        await page.goto(route); await page.waitForLoadState('networkidle');
        const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        expect(violations.map(v => `${route} ${width}: ${v.id} ${v.nodes[0].target}`)).toEqual([]);
      }
    }
  });
}

test('hero: next, previous and paused playback', async ({ page }) => {
  await calm(page); await page.goto('/');
  const current = page.locator('.dbh .swiper-slide-active');
  const button = (name: string) => page.locator('.dbh-controls-global').getByRole('button', { name, exact: true });
  await expect(current).toContainText('Digital Products');
  await button('Next slide').click(); await expect(current).toContainText('From Idea');
  await button('Next slide').click(); await expect(current).toContainText('Grows Business');
  await button('Previous slide').click(); await expect(current).toContainText('From Idea');
  await expect(button('Play slides')).toBeVisible();
});
test('hero advances by itself', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.dbh .swiper-slide-active')).toContainText('From Idea', { timeout: 12000 });
});
test('header appears once the hero has scrolled away, and hides again', async ({ page }) => {
  await calm(page); await page.goto('/');
  await expect(page.locator('.header')).toHaveAttribute('inert', '');
  await page.locator('#services').scrollIntoViewIfNeeded(); await expect(page.locator('.header')).not.toHaveAttribute('inert', '');
  await page.evaluate(() => scrollTo(0, 0)); await expect(page.locator('.header')).toHaveAttribute('inert', '');
});

test('headings play on every scroll down and never move on the way up', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto('/'); await page.waitForLoadState('networkidle');
  const title = page.locator('.pg .slide-l'), jump = (top: number) => page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), top);
  const y = await title.evaluate(e => e.getBoundingClientRect().top + scrollY);
  for (let pass = 0; pass < 2; pass++) {
    await jump(0); await expect(title).not.toHaveAttribute('data-shown', '');
    await jump(y - 400); await expect(title).toHaveAttribute('data-shown', ''); await expect(title).toHaveCSS('opacity', '1');
  }
  const settled = await title.evaluate(async e => { await Promise.all(e.getAnimations().map(a => a.finished)); return e.getBoundingClientRect().left; });
  await jump(y + 2000); await jump(y - 200);
  expect(await title.evaluate(e => [e.getBoundingClientRect().left, getComputedStyle(e).opacity])).toEqual([settled, '1']);
});

test('core services: autoplays, survives a manual pick, stops only on pause', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto('/');
  const rail = page.locator('#services'), count = rail.locator('.cs-count b');
  await rail.scrollIntoViewIfNeeded();
  await expect(count).toHaveText('02', { timeout: 9000 });
  await rail.getByRole('button', { name: 'Show Consultancy' }).click(); await expect(count).toHaveText('05');
  await expect(count).toHaveText('06', { timeout: 9000 });
  await rail.getByRole('button', { name: 'Pause services' }).click();
  const held = await count.textContent(); await page.waitForTimeout(4500); await expect(count).toHaveText(held!);
});
test('core services: a side card comes to the centre, the centred card opens its page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await calm(page); await page.goto('/');
  const rail = page.locator('#services'); await rail.scrollIntoViewIfNeeded();
  await rail.locator('.cs-slide', { hasText: 'Mobile Application' }).locator('a').click();
  await expect(rail.locator('.cs-count b')).toHaveText('02'); await expect(page).toHaveURL('/');
  await rail.locator('.cs-slide[data-active="true"] a').click(); await expect(page).toHaveURL('/services/mobile-application');
});

test('globe: picking a country updates the panel', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await calm(page); await page.goto('/');
  await page.locator('.pg').scrollIntoViewIfNeeded();
  await page.locator('.pg-pin', { hasText: 'United Kingdom' }).locator('.pg-pin-label').click();
  await expect(page.locator('.pg-panel')).toContainText('United Kingdom');
});

test('social icons: only supplied profiles are links', async ({ page }) => {
  await page.goto('/about'); const social = page.locator('.ft-social');
  await expect(social.locator('li')).toHaveCount(5);
  await expect(social.getByRole('link')).toHaveCount(1);
  await expect(social.getByRole('link')).toHaveAttribute('href', /linkedin\.com\/company\/devbaytechnologies/);
});

test('theme choice is applied and remembered', async ({ page }) => {
  await calm(page); await page.goto('/about'); const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.locator('.header-theme').click(); await expect(html).toHaveAttribute('data-theme', 'light');
  await page.reload(); await expect(html).toHaveAttribute('data-theme', 'light');
});

test('mobile menu opens, escapes, restores focus and scroll, and navigates', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto('/about');
  const open = page.getByRole('button', { name: 'Open navigation' }); await open.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
  await page.keyboard.press('Escape'); await expect(page.getByRole('dialog')).not.toBeVisible(); await expect(open).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
  await open.click(); await page.getByRole('dialog').getByRole('link', { name: /Services/ }).click();
  await expect(page).toHaveURL('/services'); await expect(page.getByRole('dialog')).not.toBeVisible();
});
test('mobile hero supports touch swipe', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  const page = await context.newPage(); await page.goto('/'); await page.locator('.dbh .swiper-initialized').waitFor();
  const cdp = await context.newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 330, y: 230 }] });
  for (let x = 300; x >= 60; x -= 30) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: 230 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(page.locator('.dbh .swiper-slide-active')).toContainText('From Idea');
  await context.close();
});

test('ecosystem tabs work from the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await calm(page); await page.goto('/ecosystem');
  await page.getByRole('tab', { name: 'Connected platforms' }).click(); await expect(page.getByRole('tabpanel')).toContainText('Cloud architecture');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Business growth' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText('Growth roadmaps');
});

test('contact form validates, and says so when nothing was delivered', async ({ page, request }) => {
  test.skip(!!process.env.CONTACT_WEBHOOK_URL, 'A delivery webhook is configured; this test must not send real enquiries.');
  await page.goto('/contact'); const send = page.getByRole('button', { name: 'Send Message' });
  await send.click(); await expect(page.locator('#name-error')).toContainText('full name'); await expect(page.locator('#name')).toBeFocused();
  await page.getByLabel('Full name').fill('Website Tester'); await page.getByLabel('Company', { exact: true }).fill('Test project');
  await page.locator('#email').fill('test@example.org'); await page.getByLabel('Service of interest').selectOption('ai-agents');
  await page.getByLabel('Tell us about your project').fill('Testing a responsive website enquiry and its delivery configuration.');
  await send.click(); await expect(page.locator('.contact-form [role="status"]')).toContainText('info@devbay.ai');
  await expect(page.locator('.contact-form [role="status"]')).toContainText(/not been sent/i); await expect(send).toBeEnabled();
  expect((await request.post('/api/contact', { data: { email: 'bad' } })).status()).toBe(400);
  expect((await request.post('/api/contact', { data: { name: 'Tester', company: 'Test', email: 'test@example.org', service: 'not-sure', details: 'This is a test project description.', website: 'bot' } })).status()).toBe(400);
  expect((await request.post('/api/contact', { headers: { origin: 'https://unrelated.example' }, data: {} })).status()).toBe(403);
});
