import type { Locale } from '@/lib/i18n';
import { PageHead } from './PageHead';

export interface LegalCopy {
  title: string;
  intro: string;
  description: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}

export function LegalPage({ lang, path, copy }: { lang: Locale; path: string; copy: LegalCopy }) {
  return (
    <>
      <PageHead lang={lang} title={copy.title} intro={copy.intro} crumbs={[{ name: copy.title, path }]} />
      <div className="wrap py-12">
        <div className="grid max-w-[720px] gap-8">
          {copy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-2">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <p className="border-t-[1.5px] border-concrete pt-4 text-[0.9rem] text-moss">{copy.updated}</p>
        </div>
      </div>
    </>
  );
}
