import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { allPages, bodyFont, headingFont, liveCopy } from './pages';

for (const path of allPages) {
  test(`${path} loads cleanly`, async ({ page }) => {
    const consoleErrors: string[] = [];
    const failedRequests: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(`${m.text()} (${m.location()?.url ?? ''})`); });
    page.on('pageerror', (e) => consoleErrors.push(e.message));
    page.on('response', (r) => { if (r.status() >= 400) failedRequests.push(`${r.status()} ${r.url()}`); });

    const res = await page.goto(path, { waitUntil: 'networkidle' });
    expect(res?.status()).toBe(200);
    expect(failedRequests, failedRequests.join('\n')).toEqual([]);
    expect(consoleErrors, consoleErrors.join('\n')).toEqual([]);

    // Exactly one h1, a title, a meta description and a self-canonical URL.
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.title()).toMatch(/CVerse\.ai/);
    const desc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(desc && desc.length).toBeGreaterThan(40);
    expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toMatch(new RegExp(`${path.replace(/\//g, '\\/')}$`));

    // No JavaScript ships: the only scripts are JSON-LD, and each one parses.
    const scripts = await page.locator('script').evaluateAll((els) => els.map((el) => [el.getAttribute('type'), el.textContent ?? '']));
    for (const [type, text] of scripts) {
      expect(type).toBe('application/ld+json');
      expect(() => JSON.parse(text ?? '')).not.toThrow();
    }
    expect(scripts.length).toBe(1);

    // No horizontal overflow.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test(`${path} has no serious accessibility violations`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' });
    // Let entrance animations finish so axe measures final colours, not mid-fade blends.
    await page.evaluate(() =>
      Promise.all(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished)),
    );
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'best-practice']).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(
      serious,
      serious.map((v) => `${v.id}: ${v.help}\n  ${v.nodes.map((n) => n.target.join(' ')).join('\n  ')}`).join('\n'),
    ).toEqual([]);
  });
}

for (const [path, strings] of Object.entries(liveCopy)) {
  test(`${path} carries the previous site's copy verbatim`, async ({ page }) => {
    test.skip(test.info().project.name === 'mobile', 'Copy is identical on mobile');
    await page.goto(path);
    // textContent ignores CSS text-transform; Markdown curls apostrophes, so compare them loosely.
    const text = ((await page.locator('main').textContent()) ?? '').replace(/\s+/g, ' ').replace(/[\u2018\u2019]/g, "'");
    for (const s of strings) expect(text).toContain(s);
  });
}

test('pages use the Timeless fonts', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  expect(await page.locator('h1').evaluate((el) => getComputedStyle(el).fontFamily)).toContain(headingFont);
  expect(await page.locator('body').evaluate((el) => getComputedStyle(el).fontFamily)).toContain(bodyFont);
  for (const f of [headingFont, bodyFont]) {
    expect(await page.evaluate((name) => document.fonts.check(`16px "${name}"`), f), `${f} should be loaded`).toBe(true);
  }
});

test('home links each section to its own page', async ({ page }) => {
  await page.goto('/');
  for (const [name, href] of [['Our AI Native Services', '/services/'], ['Engineered for Enterprise Scale', '/enterprise/'], ['Articles', '/articles/'], ['Get in Touch', '/contact/']]) {
    await expect(page.getByRole('heading', { name }).getByRole('link')).toHaveAttribute('href', href);
  }
  await expect(page.locator('a[href^="#"]').filter({ hasNotText: 'Skip to content' })).toHaveCount(0);
});

test('navigation and the mobile menu reach the section pages', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) {
    await page.locator('header summary').click();
    await page.locator('header details nav').getByRole('link', { name: 'Services' }).click();
  } else {
    await page.locator('header nav').first().getByRole('link', { name: 'Services' }).click();
  }
  await expect(page).toHaveURL(/\/services\/$/);
  await expect(page.locator('h1')).toHaveText('Our AI Native Services');
  await expect(page.locator('header a[aria-current="page"]').first()).toHaveText('Services');
});

test('reduced motion stops the entrance, cursor and panel animations', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  const names = await page.locator('h1, header svg polygon, [class*="animate-cell"]').evaluateAll((els) => els.map((el) => getComputedStyle(el).animationName));
  expect(names.length).toBeGreaterThan(2);
  for (const n of names) expect(n).toBe('none');
  await ctx.close();
});

test('llms.txt lists the pages and services', async ({ request }) => {
  const res = await request.get('/llms.txt');
  expect(res.status()).toBe(200);
  const text = await res.text();
  expect(text).toMatch(/^# CVerse\.ai/);
  for (const s of ['## Services', 'Enterprise AI & LLMOps', '/articles/open-weight-serving-poc/', '/contact/']) expect(text).toContain(s);
});
