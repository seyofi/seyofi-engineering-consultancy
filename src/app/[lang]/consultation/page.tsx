import type { Metadata } from 'next';
import { ConsultationWizard } from '@/components/forms/ConsultationWizard';
import { PageHead } from '@/components/PageHead';
import { ui } from '@/content/ui';
import { readLang } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';

const copy = {
  ar: {
    intro: 'خمس خطوات قصيرة. هذا عرض توضيحي، فلن يُرسل شيء.',
    description: 'صف مشروعك الهندسي في خمس خطوات: النوع والموقع والخدمات وطريقة الرد.',
    after: 'ماذا يحدث بعد الإرسال في موقع حقيقي',
    steps: ['يتصل بك مدير المشروع لفهم التفاصيل.', 'نحدد موعدًا لزيارة الموقع.', 'يصلك عرض مكتوب بالنطاق والرسوم والمواعيد، ولا رسوم قبل موافقتك.'],
  },
  en: {
    intro: 'Five short steps. This is a demonstration, so nothing will be sent.',
    description: 'Describe your building project in five steps: type, site, services and how to reply.',
    after: 'What happens after sending, on a real site',
    steps: ['The project lead calls you to understand the details.', 'We arrange a site visit.', 'You receive a written offer with scope, fee and dates. Nothing is charged before you accept.'],
  },
};

export async function generateMetadata({ params }: PageProps<'/[lang]/consultation'>): Promise<Metadata> {
  const lang = await readLang(params);
  return pageMetadata({ locale: lang, path: 'consultation', title: ui[lang].cta, description: copy[lang].description });
}

export default async function ConsultationPage({ params }: PageProps<'/[lang]/consultation'>) {
  const lang = await readLang(params);
  const t = copy[lang];

  return (
    <>
      <PageHead lang={lang} title={ui[lang].cta} intro={t.intro} crumbs={[{ name: ui[lang].cta, path: 'consultation' }]} />
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <ConsultationWizard lang={lang} />
        <aside className="self-start border-s-[3px] border-survey ps-4">
          <h2 className="text-lg font-bold">{t.after}</h2>
          <ol className="mt-3 grid list-decimal gap-3 ps-5 text-[0.95rem]">
            {t.steps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </aside>
      </div>
    </>
  );
}
