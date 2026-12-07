import type { Metadata } from 'next';
import { type LegalCopy, LegalPage } from '@/components/LegalPage';
import type { Locale } from '@/lib/i18n';
import { readLang } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';

const copy: Record<Locale, LegalCopy> = {
  ar: {
    title: 'الشروط',
    intro: 'هذا موقع يعرض تصميمًا وبرمجة، وليس مكتبًا هندسيًا.',
    description: 'شروط استخدام موقع منسوب التوضيحي: منشأة غير حقيقية ومحتوى للعرض فقط.',
    updated: 'آخر تحديث: 2026',
    sections: [
      {
        heading: 'طبيعة الموقع',
        body: ['«منسوب» اسم لمنشأة غير حقيقية. المشاريع والأدوار والمواعيد المعروضة مختلقة لغرض العرض، ولا تمثل عملاء أو أعمالًا منفذة.'],
      },
      {
        heading: 'لا خدمات ولا استشارة',
        body: ['لا يقدم الموقع خدمة هندسية ولا يقبل طلبات ولا مدفوعات. لا تعتمد على أي نص فيه كاستشارة فنية. لمشروعك الحقيقي راجع مكتبًا هندسيًا مرخصًا.'],
      },
      {
        heading: 'الملكية',
        body: ['التصميم والرسوم والنصوص مملوكة لـ Seyofi Intelligent Core. الخطوط والمكتبات المستخدمة مملوكة لأصحابها برخصها المفتوحة.'],
      },
    ],
  },
  en: {
    title: 'Terms',
    intro: 'This website demonstrates design and development. It is not an engineering office.',
    description: 'Terms of the Mansoob concept site: a fictional firm with illustrative content only.',
    updated: 'Last updated: 2026',
    sections: [
      {
        heading: 'What this site is',
        body: ['Mansoob is the name of a firm that does not exist. The projects, roles and timings shown are invented for demonstration and represent no clients or completed work.'],
      },
      {
        heading: 'No services or advice',
        body: ['The site offers no engineering service and accepts no orders or payments. Do not rely on anything here as technical advice. For a real project, go to a licensed engineering office.'],
      },
      {
        heading: 'Ownership',
        body: ['The design, drawings and text belong to Seyofi Intelligent Core. Fonts and libraries remain the property of their authors under their open licences.'],
      },
    ],
  },
};

export async function generateMetadata({ params }: PageProps<'/[lang]/terms'>): Promise<Metadata> {
  const lang = await readLang(params);
  return pageMetadata({ locale: lang, path: 'terms', title: copy[lang].title, description: copy[lang].description });
}

export default async function TermsPage({ params }: PageProps<'/[lang]/terms'>) {
  const lang = await readLang(params);
  return <LegalPage lang={lang} path="terms" copy={copy[lang]} />;
}
