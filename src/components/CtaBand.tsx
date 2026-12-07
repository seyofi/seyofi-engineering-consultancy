import Link from 'next/link';
import { ui } from '@/content/ui';
import { type Locale, localePath } from '@/lib/i18n';
import { Shurfat } from './Shurfat';

const copy = {
  ar: { title: 'ابدأ بخطوة صغيرة', body: 'صف أرضك أو مبناك في خمس خطوات قصيرة.' },
  en: { title: 'Start with a small step', body: 'Describe your plot or building in five short steps.' },
};

export function CtaBand({ lang }: { lang: Locale }) {
  return (
    <>
      <Shurfat id="cta-edge" fill="#12302b" />
    <section className="on-dark bg-pine py-12 text-surface">
      <div className="wrap flex flex-wrap items-center justify-between gap-5">
        <div>
          <h2 className="text-2xl font-extrabold">{copy[lang].title}</h2>
          <p className="text-mist">{copy[lang].body}</p>
        </div>
        <Link href={localePath(lang, 'consultation')} className="btn btn-primary">
          {ui[lang].cta}
        </Link>
      </div>
    </section>
    </>
  );
}
