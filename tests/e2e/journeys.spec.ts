// What a visitor actually does on the site.
import { expect, isNarrow, open, test } from './fixtures';

test('the menu reaches every main page', async ({ page }) => {
  await open(page, '/ar/');
  const pages = [
    ['الخدمات', 'services'],
    ['المشاريع', 'projects'],
    ['مراحل العمل', 'process'],
    ['من نحن', 'about'],
    ['تواصل', 'contact'],
  ];
  for (const [label, path] of pages) {
    if (isNarrow(page)) await page.locator('header summary').click();
    await page.locator('header').getByRole('link', { name: label, exact: true }).locator('visible=true').click();
    await expect(page).toHaveURL(new RegExp(`/ar/${path}/$`));
    await expect(page.locator('h1')).toBeVisible();
    // The phone menu must not stay open over the new page.
    if (isNarrow(page)) await expect(page.locator('header details')).not.toHaveAttribute('open', /.*/);
  }
});

test('the phone menu closes with Escape and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await open(page, '/en/');
  const summary = page.locator('header summary');
  await summary.click();
  await expect(page.locator('header details')).toHaveAttribute('open', /.*/);
  await page.keyboard.press('Escape');
  await expect(page.locator('header details')).not.toHaveAttribute('open', /.*/);
  await expect(summary).toBeFocused();
});

test('switching language stays on the same page and flips direction', async ({ page }) => {
  await open(page, '/ar/projects/cold-store/');
  await page.locator('header').getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/projects\/cold-store\/$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await page.locator('header').getByRole('link', { name: 'العربية' }).click();
  await expect(page).toHaveURL(/\/ar\/projects\/cold-store\/$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});

test('choosing a city redresses the villa and carries into the request', async ({ page }) => {
  await open(page, '/ar/');
  const villa = page.locator('svg.villa');
  await expect(villa).toHaveAttribute('data-style', 'najd');
  await page.locator('label:has(input[value="hejaz"])').click();
  await expect(page.getByRole('radio', { name: 'جدة' })).toBeChecked();
  await expect(villa).toHaveAttribute('data-style', 'hejaz');
  await expect(page.getByRole('heading', { name: 'العمارة الحجازية الساحلية' })).toBeVisible();

  await page.getByRole('link', { name: 'اطلب تصميمًا بهذا الطراز' }).click();
  await expect(page).toHaveURL(/\/ar\/consultation\/\?city=jeddah$/);
  await page.getByRole('radio', { name: 'فيلا سكنية' }).check();
  await page.getByRole('radio', { name: 'لدي أرض فقط' }).check();
  await page.getByRole('button', { name: 'التالي' }).click();
  await expect(page.getByLabel('المدينة')).toHaveValue('jeddah');
});

test('each service lights its own part of the building', async ({ page }) => {
  await open(page, '/ar/');
  const soil = page.locator('[data-layer="soil"]');
  const point = async (key: string) => {
    const item = page.locator(`[data-service="${key}"]`);
    await item.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await item.locator('h3').hover();
  };

  await point('structure');
  await expect(soil).toHaveAttribute('data-lit', 'false');
  await expect(page.locator('[data-layer="structure"]')).toHaveAttribute('data-lit', 'true');
  // Supervision covers the whole building.
  await point('supervision');
  await expect(soil).toHaveAttribute('data-lit', 'true');

  await page.locator('[data-service="soil"]').getByRole('link', { name: /تفاصيل الخدمة/ }).click();
  await expect(page).toHaveURL(/\/ar\/services\/#soil$/);
  await expect(page.getByRole('heading', { name: 'التربة والأساسات' })).toBeInViewport();
});

test('projects can be filtered, emptied and reset', async ({ page }) => {
  await open(page, '/en/projects/');
  const cards = page.locator('main article');
  await expect(cards).toHaveCount(6);
  await page.getByLabel('Project type').selectOption('commercial');
  await expect(cards).toHaveCount(2);
  await page.getByLabel('Project type').selectOption('industrial');
  await page.getByLabel('City').selectOption('abha');
  await expect(cards).toHaveCount(0);
  await expect(page.getByText('Try another city or type')).toBeVisible();
  await page.getByRole('button', { name: 'Show all' }).click();
  await expect(cards).toHaveCount(6);
  await cards.first().click();
  await expect(page).toHaveURL(/\/en\/projects\/courtyard-villa\/$/);
});

test('the short request explains mistakes, then says nothing was sent', async ({ page }) => {
  await open(page, '/ar/');
  const send = page.getByRole('button', { name: 'أرسل الطلب' });
  await send.click();
  const summary = page.getByText('راجع هذه الحقول').locator('..');
  await expect(summary).toBeFocused();
  await expect(summary.getByRole('link')).toHaveCount(3);

  await page.getByLabel('الاسم').fill('اختبار');
  await page.getByLabel('رقم الجوال').fill('0112345678');
  await page.getByLabel('المدينة').fill('الرياض');
  await send.click();
  await expect(page.getByLabel('رقم الجوال')).toHaveAttribute('aria-invalid', 'true');

  await page.getByLabel('رقم الجوال').fill('٠٥٠١٢٣٤٥٦٧');
  await send.click();
  await expect(page.getByRole('heading', { name: 'عرض توضيحي: لم يُرسل طلبك' })).toBeFocused();
  await expect(page.getByText('+966501234567')).toBeVisible();
  expect(page.url()).not.toContain('?');

  await page.getByRole('button', { name: 'اكتب طلبًا جديدًا' }).click();
  await expect(page.getByLabel('الاسم')).toHaveValue('');
});

test('the contact form validates and confirms honestly', async ({ page }) => {
  await open(page, '/en/contact/');
  await page.getByLabel('Name').fill('Test');
  await page.getByLabel('Email').fill('not-an-email');
  await page.getByLabel('Your message').fill('short');
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByText('Enter a valid email').first()).toBeVisible();
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Your message').fill('A question about a small building.');
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByRole('heading', { name: 'Demonstration: your request was not sent' })).toBeVisible();
});

test('the consultation request works from first step to result', async ({ page }) => {
  await open(page, '/ar/services/');
  await page.locator('#structure').getByRole('link', { name: 'اطلب هذه الخدمة' }).click();
  await expect(page).toHaveURL(/\/ar\/consultation\/\?service=structure$/);

  const next = page.getByRole('button', { name: 'التالي' });
  const title = page.locator('form h2');

  await next.click();
  await expect(page.getByText('اختر إجابة.').first()).toBeVisible();
  await page.getByRole('radio', { name: 'فيلا سكنية' }).check();
  await page.getByRole('radio', { name: 'لدي أرض فقط' }).check();
  await next.click();

  await expect(title).toHaveText('أين الموقع؟');
  await expect(title).toBeFocused();
  await page.getByLabel('المدينة').selectOption('riyadh');
  await page.getByLabel(/مساحة الأرض/).fill('كبيرة');
  await next.click();
  await expect(page.getByLabel(/مساحة الأرض/)).toHaveAttribute('aria-invalid', 'true');
  await page.getByLabel(/مساحة الأرض/).fill('450');
  await next.click();

  await expect(page.getByRole('checkbox', { name: 'الهيكل الإنشائي' })).toBeChecked();
  await page.getByRole('checkbox', { name: 'التربة والأساسات' }).check();
  await page.getByRole('radio', { name: 'خلال شهر' }).check();
  await next.click();

  await page.getByLabel('الاسم').fill('اختبار');
  await page.getByLabel('رقم الجوال').fill('0501234567');
  await next.click();
  await expect(page.getByText('وافق على استخدام بياناتك').first()).toBeVisible();
  await page.getByRole('checkbox', { name: /أوافق على استخدام بياناتي/ }).check();
  await next.click();

  await expect(title).toHaveText('راجع طلبك قبل الإرسال');
  await expect(page.getByText('الهيكل الإنشائي، التربة والأساسات')).toBeVisible();

  await page.getByRole('button', { name: 'عدّل الموقع' }).click();
  await expect(page.getByLabel('المدينة')).toHaveValue('riyadh');
  await page.getByLabel('المدينة').selectOption('jeddah');
  // One press returns to the review; no walking through the later steps again.
  await page.getByRole('button', { name: 'ارجع إلى المراجعة' }).click();
  await expect(title).toHaveText('راجع طلبك قبل الإرسال');
  await expect(page.getByText('جدة', { exact: true })).toBeVisible();

  // The browser's Back button walks the steps and keeps the answers.
  await page.goBack();
  await expect(page.getByRole('button', { name: 'ارجع إلى المراجعة' })).toHaveCount(0);
  await expect(title).not.toHaveText('راجع طلبك قبل الإرسال');
  await expect(page).toHaveURL(/\/ar\/consultation\//);
  await page.goForward();
  await expect(title).toHaveText('راجع طلبك قبل الإرسال');

  await page.getByRole('button', { name: 'أرسل الطلب' }).click();
  await expect(page.getByRole('heading', { name: 'عرض توضيحي: لم يُرسل طلبك' })).toBeFocused();
  await expect(page.getByText('+966501234567')).toBeVisible();
});

test('going back keeps what was typed in the consultation request', async ({ page }) => {
  await open(page, '/en/consultation/');
  const title = page.locator('form h2');
  await page.getByRole('radio', { name: 'Villa' }).check();
  await page.getByRole('radio', { name: 'I have a plot only' }).check();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByLabel('District').fill('North');

  await page.goBack();
  await expect(title).toHaveText('What is the project?');
  await expect(page.getByRole('radio', { name: 'Villa' })).toBeChecked();

  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByLabel('District')).toHaveValue('North');
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(title).toHaveText('What is the project?');
});

test('the keyboard can always see where it is', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'WebKit only tabs to links when the system setting asks for it');
  for (const path of ['/ar/', '/ar/consultation/', '/ar/projects/', '/en/contact/']) {
    await open(page, path);
    const hidden = new Set<string>();
    for (let i = 0; i < 70; i += 1) {
      await page.keyboard.press('Tab');
      const bad = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement | null;
        if (!element || element === document.body) return null;
        // Project cards draw the ring around the whole card instead of the title,
        // and a hidden radio draws it around its label.
        const own = element.classList.contains('sr-only') ? element.closest('label') : element;
        const ringed = [own, element.closest('article')].find((node) => node && getComputedStyle(node).outlineStyle !== 'none');
        if (!ringed) return `no ring: ${element.outerHTML.slice(0, 90)}`;

        // WCAG 1.4.11: the ring needs 3:1 against what is behind it.
        const channels = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);
        const luminance = (color: string) => {
          const [r, g, b] = channels(color).map((value) => {
            const c = value / 255;
            return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
        };
        let backdrop = ringed.parentElement;
        const clear = (node: Element) => {
          const parts = channels(getComputedStyle(node).backgroundColor);
          return parts.length === 4 && parts[3] === 0;
        };
        while (backdrop && clear(backdrop)) backdrop = backdrop.parentElement;
        const behind = backdrop ? getComputedStyle(backdrop).backgroundColor : 'rgb(255, 255, 255)';
        const [dark, light] = [luminance(getComputedStyle(ringed).outlineColor), luminance(behind)].sort((a, b) => a - b);
        const ratio = (light! + 0.05) / (dark! + 0.05);
        return ratio >= 3 ? null : `faint ring ${ratio.toFixed(2)}:1 on ${element.outerHTML.slice(0, 90)}`;
      });
      if (bad) hidden.add(bad);
    }
    expect([...hidden], path).toEqual([]);
  }
});

test('the skip link is first and jumps to the content', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'WebKit only tabs to links when the system setting asks for it');
  await open(page, '/en/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});
