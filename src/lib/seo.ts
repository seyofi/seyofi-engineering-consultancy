import type { Metadata } from 'next';
import { type Locale, localePath, otherLocale } from './i18n';
import { SITE_INDEXABLE, SITE_URL } from './site';

const brandName = { ar: 'منسوب', en: 'Mansoob' } as const;

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const url = absoluteUrl(localePath(locale, path));
  const fullTitle = path === '' ? title : `${title} | ${brandName[locale]}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
      languages: {
        ar: absoluteUrl(localePath('ar', path)),
        en: absoluteUrl(localePath('en', path)),
        'x-default': absoluteUrl(localePath('ar', path)),
      },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: brandName[locale],
      title: fullTitle,
      description,
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: otherLocale(locale) === 'ar' ? 'ar_SA' : 'en_US',
      images: [{ url: absoluteUrl(`/og/og-${locale}.png`), width: 1200, height: 630, alt: brandName[locale] }],
    },
    twitter: { card: 'summary_large_image' },
    robots: SITE_INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  };
}
