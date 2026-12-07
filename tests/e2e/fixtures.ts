import { expect, type Page, test as base } from '@playwright/test';

/** Every test also fails on script errors, broken files or a call to another site. */
export const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page, baseURL }, use) => {
      const problems: string[] = [];
      page.on('pageerror', (error) => {
        // WebKit reports a prefetch that a page change cut off as an "access
        // control" error. Real blocked files still fail through `response`.
        if (/__next\..*_rsc=.*due to access control checks/.test(error.message)) return;
        problems.push(`script error: ${error.message}`);
      });
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(`console: ${message.text()}`);
      });
      page.on('request', (request) => {
        const url = request.url();
        if (url.startsWith('http') && !url.startsWith(baseURL!)) problems.push(`external request: ${url}`);
        // The router checks pages with HEAD; anything that could carry form data fails.
        if (!['GET', 'HEAD'].includes(request.method())) problems.push(`unexpected ${request.method()} request: ${url}`);
      });
      page.on('response', (response) => {
        if (response.status() >= 400 && !response.url().includes('/no-such-page')) problems.push(`${response.status()}: ${response.url()}`);
      });
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

export const isNarrow = (page: Page) => page.viewportSize()!.width <= 1000;

/** Opens a page and waits until its scripts have taken over. */
export async function open(page: Page, path: string) {
  await page.goto(path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
}

export const horizontalOverflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
