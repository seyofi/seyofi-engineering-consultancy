'use client';

import { usePathname } from 'next/navigation';
import { ui } from '@/content/ui';
import { type Locale, otherLocale, switchLocale } from '@/lib/i18n';
import { BASE_PATH } from '@/lib/site';

export function LanguageSwitch({ lang, className }: { lang: Locale; className?: string }) {
  const pathname = usePathname();
  const target = otherLocale(lang);
  // A full page load, so <html lang> and <html dir> are always correct.
  return (
    <a href={`${BASE_PATH}${switchLocale(pathname, target)}`} hrefLang={target} lang={target} className={className}>
      {ui[lang].otherLanguage}
    </a>
  );
}
