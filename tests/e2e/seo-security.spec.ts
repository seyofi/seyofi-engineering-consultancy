// Search tags and security headers do not change between screen sizes.
import { sitePaths } from '../../src/lib/routes';
import { expect, open, test } from './fixtures';

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chrome-desktop', 'checked once');
});

test('every page has its own title, description, canonical and language links', async ({ page }) => {
  const titles = new Set<string>();
  for (const lang of ['ar', 'en']) {
    for (const path of sitePaths) {
      const suffix = path ? `${path}/` : '';
      await open(page, `/${lang}/${suffix}`);
      const head = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
        alternates: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((node) => `${node.getAttribute('hreflang')} ${node.getAttribute('href')}`),
        robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '',
        ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? '',
        data: [...document.querySelectorAll('script[type="application/ld+json"]')].map((node) => JSON.parse(node.textContent!)['@type']),
      }));
      titles.add(head.title);
      expect(head.description.length, path).toBeGreaterThan(40);
      expect(head.canonical).toBe(`https://mansoob.example/${lang}/${suffix}`);
      expect(head.alternates.sort()).toEqual([
        `ar https://mansoob.example/ar/${suffix}`,
        `en https://mansoob.example/en/${suffix}`,
        `x-default https://mansoob.example/ar/${suffix}`,
      ]);
      expect(head.robots).toContain('noindex');
      expect(head.ogImage).toBe(`https://mansoob.example/og/og-${lang}.png`);
      expect(head.data).toEqual([path ? 'BreadcrumbList' : 'WebSite']);
    }
  }
  expect(titles.size).toBe(sitePaths.length * 2);
});

test('robots, sitemap, icons and sharing images exist', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Allow: /');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(sitePaths.length * 2);
  for (const file of ['/og/og-ar.png', '/og/og-en.png', '/licenses/ibm-plex-sans-arabic-OFL.txt', '/brand/logo-ar.svg']) {
    expect((await request.get(file)).status(), file).toBe(200);
  }
});

test('pages carry a content security policy and protective headers', async ({ page }) => {
  const response = await page.goto('/ar/');
  const headers = response!.headers();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-frame-options']).toBe('DENY');
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");

  const policy = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  expect(policy).toContain("default-src 'self'");
  expect(policy).toMatch(/script-src 'self' 'sha256-/);
  expect(policy!.split(';').find((rule) => rule.trim().startsWith('script-src'))).not.toContain('unsafe');
});

test('an injected inline script is refused by the policy', async ({ page, problems }) => {
  await open(page, '/ar/');
  const ran = await page.evaluate(() => {
    const script = document.createElement('script');
    script.textContent = 'window.__injected = true';
    document.body.append(script);
    return Boolean((window as unknown as { __injected?: boolean }).__injected);
  });
  expect(ran).toBe(false);
  // The refusal is logged to the console, which is the point of this test.
  problems.splice(0, problems.length, ...problems.filter((problem) => !problem.includes('Content Security Policy')));
});

test('nothing is stored in the browser', async ({ page, context }) => {
  await open(page, '/ar/consultation/');
  await page.getByRole('radio', { name: 'فيلا سكنية' }).check();
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});
