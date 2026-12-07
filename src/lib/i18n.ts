export const locales = ['ar', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ar';

export type Localized<T = string> = Record<Locale, T>;

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const dirOf = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr');
export const otherLocale = (locale: Locale): Locale => (locale === 'ar' ? 'en' : 'ar');

/** Builds an in-site path such as `/ar/services/`. `path` has no leading locale. */
export function localePath(locale: Locale, path = ''): string {
  const [pathname = '', hash] = path.split('#');
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return `/${locale}/${clean ? `${clean}/` : ''}${hash ? `#${hash}` : ''}`;
}

/** Same page in another language: `/ar/projects/x/` → `/en/projects/x/`. */
export function switchLocale(pathname: string, target: Locale): string {
  const rest = pathname.replace(/^\/(ar|en)(?=\/|$)/, '');
  return localePath(target, rest);
}
