import Link from 'next/link';
import { ui } from '@/content/ui';
import { type Locale, localePath } from '@/lib/i18n';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';

export function Header({ lang }: { lang: Locale }) {
  const t = ui[lang];
  return (
    <header className="border-b-2 border-pine bg-surface">
      <p className="bg-pine px-5 py-1.5 text-center text-[0.82rem] leading-normal text-surface">{t.concept}</p>
      <div className="wrap flex min-h-[76px] items-center gap-3 lg:gap-6">
        <Link href={localePath(lang)} className="shrink-0">
          <Logo lang={lang} height={lang === 'ar' ? 42 : 38} />
        </Link>
        <nav aria-label={t.mainNav} className="ms-auto hidden lg:block">
          <ul className="flex gap-6 font-medium">
            <NavLinks lang={lang} />
          </ul>
        </nav>
        <LanguageSwitch lang={lang} className="ms-auto text-[0.95rem] font-semibold underline-offset-4 hover:underline lg:ms-0" />
        <Link href={localePath(lang, 'consultation')} className="btn btn-primary btn-small hidden lg:inline-flex">
          {t.cta}
        </Link>
        <MobileMenu lang={lang} />
      </div>
    </header>
  );
}
