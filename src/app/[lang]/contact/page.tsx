import type { Metadata } from 'next';
import Link from 'next/link';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { PageHead } from '@/components/PageHead';
import { ui } from '@/content/ui';
import { localePath } from '@/lib/i18n';
import { readLang } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';

const copy = {
  ar: {
    title: 'تواصل معنا',
    intro: 'لسؤال أو تعاون. ولطلب تصميم أو إشراف استخدم طلب الاستشارة، فهو أسرع.',
    description: 'أرسل سؤالًا إلى منسوب (موقع توضيحي): استفسار عام أو عرض سعر أو تعاون.',
    office: 'المكتب',
    rows: [
      ['المدينة', 'الرياض (توضيحي)'],
      ['أيام العمل', 'الأحد إلى الخميس'],
      ['الساعات', '8 صباحًا إلى 5 مساءً'],
    ],
    none: 'لا نعرض هاتفًا ولا بريدًا لأن المنشأة غير حقيقية. في موقع العميل يظهران هنا.',
  },
  en: {
    title: 'Contact us',
    intro: 'For a question or a partnership. For design or supervision, the consultation request is quicker.',
    description: 'Send a question to Mansoob (a concept website): general enquiry, fee proposal or partnership.',
    office: 'The office',
    rows: [
      ['City', 'Riyadh (illustrative)'],
      ['Working days', 'Sunday to Thursday'],
      ['Hours', '8 am to 5 pm'],
    ],
    none: 'No phone or email is shown because the firm is not real. A client’s site would list them here.',
  },
};

export async function generateMetadata({ params }: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const lang = await readLang(params);
  return pageMetadata({ locale: lang, path: 'contact', title: copy[lang].title, description: copy[lang].description });
}

export default async function ContactPage({ params }: PageProps<'/[lang]/contact'>) {
  const lang = await readLang(params);
  const t = copy[lang];

  return (
    <>
      <PageHead lang={lang} title={t.title} intro={t.intro} crumbs={[{ name: ui[lang].contact, path: 'contact' }]}>
        <Link href={localePath(lang, 'consultation')} className="btn btn-primary mt-5">
          {ui[lang].cta}
        </Link>
      </PageHead>
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <InquiryForm lang={lang} />
        <aside className="self-start">
          <h2 className="text-lg font-bold">{t.office}</h2>
          <dl className="mt-3 border-t-2 border-pine">
            {t.rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 border-b-[1.5px] border-concrete py-2.5">
                <dt className="text-moss">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[0.9rem] text-moss">{t.none}</p>
        </aside>
      </div>
    </>
  );
}
