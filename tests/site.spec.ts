import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
const routes = ['/', '/about', '/services', '/services/ai-agents', '/work', '/work/sadapay', '/ecosystem', '/careers', '/contact', '/privacy', '/terms'];
const calm = (page: Page) => page.emulateMedia({ reducedMotion: 'reduce' });

for (const width of widths) {
  test(`homepage fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 }); await calm(page);
    const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await expect(page.locator('.cine-cap .cine-row').first()).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.header')).toBeInViewport();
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

/** Scrolls to a position in the film (0–1). */
const film = (page: Page, p: number) => page.evaluate(n => { const f = document.querySelector<HTMLElement>('#film')!; scrollTo({ top: f.offsetTop + (f.offsetHeight - innerHeight) * n, behavior: 'instant' }); }, p);
const STORY = [[-1, .42, 'Build & scale digital products.'], [.52, .88, 'Every great product has a beginning.'], [1.18, 1.9, 'It starts with a spark.'], [2.16, 2.93, 'You bring the idea.'], [3.16, 3.93, 'We give it a shape.'], [4.2, 4.93, 'We make it think.'], [5.5, 5.95, 'We put it in their hands.'], [6.34, 6.95, 'Then it grows.'], [7.74, 8.29, 'The next story is yours.']] as const;
for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test(`film: every caption is whole for half of its time at ${viewport.width}px`, async ({ page }) => {
    test.setTimeout(90000); await page.setViewportSize(viewport); await page.goto('/');
    for (const [from, to, sentence] of STORY) for (const share of from < 0 ? [0, .84] : [.33, .84]) {
      const start = Math.max(from, 0); await film(page, (start + (to - start) * share) / 8 * .965);
      const heading = page.getByRole('heading', { name: sentence, exact: true }), caption = page.locator('.cine-cap').filter({ has: heading });
      await expect.poll(() => caption.evaluate(e => Math.min(...[e, ...e.querySelectorAll('.cine-w, p, .cine-row')].map(n => +getComputedStyle(n).opacity))), { message: `${sentence} ${share}` }).toBe(1);
      const rows = await caption.locator('.cine-w').evaluateAll(w => new Set(w.map(e => (e as HTMLElement).offsetTop)).size); expect(rows, sentence).toBeLessThanOrEqual(3);
      const [box, bar] = [await caption.boundingBox(), await page.locator('.cine-dots').boundingBox()]; expect(box!.y + box!.height).toBeLessThan(bar!.y);
    }
    await film(page, 7.2 / 8 * .965); await expect(page.locator('.cine-word')).toHaveCSS('opacity', '1');
    await film(page, 1); await expect(page.locator('.cine-stage')).toHaveCSS('border-radius', '34px');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
  test(`film: slow or fast, up or down, captions never overlap at ${viewport.width}px`, async ({ page }) => {
    test.setTimeout(90000); await page.setViewportSize(viewport); await page.goto('/'); await page.waitForLoadState('networkidle');
    const result = await page.evaluate(async () => {
      const film = document.querySelector<HTMLElement>('#film')!, length = film.offsetHeight - innerHeight, layers = [...film.querySelectorAll<HTMLElement>('.cine-cap, .cine-word')];
      const seen = new Set<number>(); let most = 0;
      const sweep = (from: number, to: number, ms: number) => new Promise<void>(done => {
        const t0 = performance.now(), step = () => {
          const k = Math.min(1, (performance.now() - t0) / ms); scrollTo({ top: length * (from + (to - from) * k), behavior: 'instant' });
          const on = layers.filter(l => getComputedStyle(l).visibility === 'visible' && +getComputedStyle(l).opacity > 0); on.forEach(l => seen.add(layers.indexOf(l))); most = Math.max(most, on.length);
          if (k < 1) requestAnimationFrame(step); else done();
        }; step();
      });
      await sweep(0, 1, 12000); const down = seen.size; seen.clear(); await sweep(1, 0, 12000); const up = seen.size;
      for (let n = 0; n < 3; n++) { await sweep(0, 1, 700); await sweep(1, 0, 700); }
      return { most, down, up };
    });
    expect(result).toEqual({ most: 1, down: 10, up: 10 });
    await expect(page.locator('h1')).toBeVisible(); await expect(page.locator('.cine-cap:visible')).toHaveCount(1);
  });
}
test('film: chapter bar jumps, even against scroll momentum', async ({ page }) => {
  await page.goto('/'); await page.waitForLoadState('networkidle');
  await page.mouse.move(500, 300); await page.mouse.wheel(0, 900);
  await page.locator('.cine-dots').getByText('World').click(); await page.waitForTimeout(1500);
  expect(await page.evaluate(() => { const f = document.querySelector<HTMLElement>('#film')!; return scrollY / (f.offsetHeight - innerHeight); })).toBeCloseTo(7.3 / 8 * .965, 2);
});
test('film: skip intro goes to the next section', async ({ page }) => {
  await page.goto('/'); await page.locator('.cine-skip').focus(); await page.keyboard.press('Enter');
  await expect.poll(() => page.locator('#film + *').evaluate(e => Math.round(e.getBoundingClientRect().top))).toBe(84);
  await page.keyboard.press('Tab'); expect(await page.evaluate(() => !!document.activeElement!.closest('#group'))).toBe(true);
});
test('film: frame files are cached for a year', async ({ request }) => {
  expect((await request.head('/cinematic/f/11a.json?v=6')).headers()['cache-control']).toBe('public, max-age=31536000, immutable');
});
test('film: buttons lead to the real pages', async ({ page }) => {
  await page.goto('/'); const link = (name: string) => page.locator('.cine-cap a', { hasText: name });
  await expect(link('Explore our services')).toHaveAttribute('href', '/services');
  await expect(link('Start your story')).toHaveAttribute('href', '/contact');
  await expect(link('See our work')).toHaveCount(2); for (const work of await link('See our work').all()) await expect(work).toHaveAttribute('href', '/work');
});
test('film: the space behind the card matches the next section', async ({ page }) => {
  for (const [theme, color] of [['dark', 'rgb(5, 10, 16)'], ['light', 'rgb(255, 255, 255)']]) {
    await page.goto('/about'); await page.evaluate(t => localStorage.setItem('devbay-theme', t), theme); await page.goto('/');
    await expect(page.locator('#film')).toHaveCSS('background-color', color);
    const next = await page.locator('.pg').evaluate(e => { const s = getComputedStyle(e); return s.backgroundImage + s.backgroundColor; });
    expect(next.match(/rgb\([^)]*\)/)![0]).toBe(color);
  }
});
test('film: leaving the page stops the loop and closes every decoded frame', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { bitmaps: number; draws: number }; w.bitmaps = 0; w.draws = 0;
    const create = window.createImageBitmap.bind(window) as (b: Blob) => Promise<ImageBitmap>, close = ImageBitmap.prototype.close, draw = CanvasRenderingContext2D.prototype.fillRect;
    window.createImageBitmap = (async (b: Blob) => { const r = await create(b); w.bitmaps++; return r; }) as typeof window.createImageBitmap;
    ImageBitmap.prototype.close = function () { w.bitmaps--; return close.call(this); };
    const Native = window.Image, images: HTMLImageElement[] = []; (window as unknown as { images: HTMLImageElement[] }).images = images;
    window.Image = class extends Native { constructor() { super(); images.push(this); } };
    CanvasRenderingContext2D.prototype.fillRect = function (...a) { if (this.canvas.closest('#film') || !this.canvas.isConnected) w.draws++; return draw.apply(this, a); };
  });
  const counts = () => page.evaluate(() => { const w = window as unknown as { bitmaps: number; draws: number }; return [w.bitmaps, w.draws]; });
  await page.goto('/'); await page.waitForLoadState('networkidle');
  for (const at of [.05, .2, .4, .6, .8, 0]) { await film(page, at); await page.waitForTimeout(400); }
  expect((await counts())[0]).toBeGreaterThan(5);
  const hd = await page.evaluateHandle(() => (window as unknown as { images: HTMLImageElement[] }).images.filter(i => i.src.includes('laptop-hd')));
  const stills = () => hd.evaluate(list => list.map(i => [!!i.onload, i.getAttribute('src') ?? '']));
  expect(await stills()).toEqual([[true, '/cinematic/laptop-hd.webp']]);
  await page.locator('.cine-cap a', { hasText: 'Explore our services' }).click(); await expect(page).toHaveURL('/services');
  await expect(page.locator('#film')).toHaveCount(0); await page.waitForTimeout(500);
  const [open, draws] = await counts(); expect(open).toBe(0);
  expect(await stills()).toEqual([[false, '']]);
  await page.waitForTimeout(500); expect((await counts())[1]).toBe(draws);
});
test('film: reduced motion or no JavaScript shows the poster with the first caption', async ({ browser, baseURL }) => {
  for (const options of [{ reducedMotion: 'reduce' as const }, { javaScriptEnabled: false }]) {
    const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 }, ...options }), page = await context.newPage(); await page.goto('/');
    expect((await page.locator('#film').boundingBox())!.height).toBe(900);
    await expect(page.locator('.cine-stage')).toHaveCSS('background-image', /poster-laptop-hd/);
    await expect(page.locator('.cine-cap:visible')).toHaveCount(1); await expect(page.locator('h1')).toBeVisible();
    await context.close();
  }
});
test('section links land on their section below the film', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const top = (id: string) => page.locator('#' + id).evaluate(e => Math.round(e.getBoundingClientRect().top));
  for (const id of ['impact', 'group', 'clients', 'testimonials']) {
    await page.goto('/about'); await page.goto('/#' + id);
    await expect.poll(() => top(id), { message: id }).toBeLessThan(260); expect(await top(id), id).toBeGreaterThan(-20);
  }
  await page.goto('/'); await page.locator('.header nav').getByRole('link', { name: 'Global Presence' }).click();
  await expect.poll(() => top('group')).toBeLessThan(120);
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
