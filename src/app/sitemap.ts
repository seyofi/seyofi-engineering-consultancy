import type { MetadataRoute } from 'next';
import { locales, localePath } from '@/lib/i18n';
import { sitePaths } from '@/lib/routes';
import { absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePaths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      alternates: { languages: { ar: absoluteUrl(localePath('ar', path)), en: absoluteUrl(localePath('en', path)) } },
    })),
  );
}
