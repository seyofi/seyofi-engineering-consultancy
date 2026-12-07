// Every page, in both languages, on every browser and screen size.
import AxeBuilder from '@axe-core/playwright';
import { sitePaths } from '../../src/lib/routes';
import { expect, horizontalOverflow, open, test } from './fixtures';

for (const lang of ['ar', 'en'] as const) {
  for (const path of sitePaths) {
    const url = `/${lang}/${path ? `${path}/` : ''}`;

    test(`${url} renders cleanly and passes the automated accessibility rules`, async ({ page }) => {
      await open(page, url);

      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('html')).toHaveAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/منسوب|Mansoob/);
      expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);

      const levels = await page.locator('main :is(h1,h2,h3)').evaluateAll((nodes) => nodes.map((node) => Number(node.tagName[1])));
      levels.forEach((level, index) => expect(level - (levels[index - 1] ?? 0), `heading order: ${levels.join(',')}`).toBeLessThanOrEqual(1));

      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`)).toEqual([]);
    });
  }
}

test('narrowest phones (320px) have no sideways scrolling', async ({ page }) => {
  test.slow(); // every page in both languages, one after another
  await page.setViewportSize({ width: 320, height: 640 });
  for (const lang of ['ar', 'en']) {
    for (const path of sitePaths) {
      await open(page, `/${lang}/${path ? `${path}/` : ''}`);
      expect(await horizontalOverflow(page), `${lang}/${path}`).toBeLessThanOrEqual(0);
    }
  }
});

test('an unknown address shows the bilingual 404 page', async ({ page, problems }) => {
  const response = await page.goto('/ar/no-such-page/');
  expect(response!.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'هذه الصفحة غير موجودة' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'This page does not exist' })).toBeVisible();
  // The browser reports the 404 itself in the console; that one is expected.
  problems.splice(0, problems.length, ...problems.filter((problem) => !problem.includes('404')));
});

test('the bare address leads to the Arabic home page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/ar\/$/);
});
