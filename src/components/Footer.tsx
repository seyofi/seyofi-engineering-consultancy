import Link from 'next/link';
import { ui } from '@/content/ui';
import { type Locale, localePath } from '@/lib/i18n';
import { Logo } from './Logo';

const links = ['services', 'projects', 'contact', 'privacy', 'terms'] as const;

export function Footer({ lang }: { lang: Locale }) {
  const t = ui[lang];
  return (
    <footer className="border-t-2 border-pine py-9 text-[0.92rem] text-moss">
      <div className="wrap grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-12">
        <Logo lang={lang} height={36} />
        <div className="grid gap-4">
          <p className="max-w-[46em]">{t.footerNote}</p>
          <nav aria-label={t.footerNav}>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {links.map((item) => (
                <li key={item}>
                  <Link href={localePath(lang, item)} className="inline-block py-1 underline underline-offset-4 hover:text-survey">
                    {t[item]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* One left-to-right box, so the English line keeps its order in Arabic pages. */}
          <p>
            <span lang="en" className="ltr inline-block">
              {t.copyright.map((part) => (
                <span key={part} className="me-1 inline-block">
                  {part}
                </span>
              ))}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
