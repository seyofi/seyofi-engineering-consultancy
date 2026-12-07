import { notFound } from 'next/navigation';
import { isLocale, type Locale } from './i18n';

/** Reads and checks the `[lang]` route parameter. */
export async function readLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
