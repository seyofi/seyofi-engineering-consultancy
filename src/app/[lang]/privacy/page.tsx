import type { Metadata } from 'next';
import { type LegalCopy, LegalPage } from '@/components/LegalPage';
import type { Locale } from '@/lib/i18n';
import { readLang } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';

/* Describes what this demonstration actually does. A real client's site needs
   its own notice, reviewed against the Saudi PDPL by a qualified person. */
const copy: Record<Locale, LegalCopy> = {
  ar: {
    title: 'الخصوصية',
    intro: 'ما يحدث لبياناتك في هذا الموقع التوضيحي، باختصار: لا شيء يُرسل ولا يُحفظ.',
    description: 'خصوصية موقع منسوب التوضيحي: لا إرسال للنماذج ولا ملفات تعريف ارتباط ولا أدوات تتبع.',
    updated: 'آخر تحديث: 2026',
    sections: [
      {
        heading: 'النماذج',
        body: ['ما تكتبه في أي نموذج يبقى داخل صفحتك في المتصفح. لا يُرسل إلى خادم ولا إلى أي طرف، ويُمحى إذا غادرت الصفحة أو حدّثتها.'],
      },
      {
        heading: 'ملفات تعريف الارتباط والتتبع',
        body: ['لا يضع الموقع ملفات تعريف ارتباط، ولا يستخدم أدوات تحليل أو إعلانات، ولا يحمّل خطوطًا أو ملفات من مواقع أخرى.'],
      },
      {
        heading: 'الاستضافة',
        body: ['قد يسجل مزود الاستضافة بيانات تقنية لكل زيارة، مثل عنوان الإنترنت ونوع المتصفح، لتشغيل الموقع وحمايته.'],
      },
      {
        heading: 'في موقع حقيقي',
        body: ['موقع يستقبل الطلبات فعلًا يحتاج إشعار خصوصية يبين الغرض ومدة الحفظ وحقوقك، ويُراجع وفق نظام حماية البيانات الشخصية لدى مختص. هذه الصفحة ليست ذلك الإشعار.'],
      },
    ],
  },
  en: {
    title: 'Privacy',
    intro: 'What happens to your details on this concept site, in short: nothing is sent or stored.',
    description: 'Privacy on the Mansoob concept site: forms are not sent, and there are no cookies or trackers.',
    updated: 'Last updated: 2026',
    sections: [
      {
        heading: 'Forms',
        body: ['What you type into a form stays inside the page in your browser. It is not sent to any server or party, and it is cleared when you leave or reload the page.'],
      },
      {
        heading: 'Cookies and tracking',
        body: ['The site sets no cookies, uses no analytics or advertising tools, and loads no fonts or files from other sites.'],
      },
      {
        heading: 'Hosting',
        body: ['The hosting provider may log technical details of each visit, such as IP address and browser type, to run and protect the site.'],
      },
      {
        heading: 'On a real site',
        body: ['A site that really receives requests needs a privacy notice stating the purpose, retention period and your rights, reviewed against the Saudi Personal Data Protection Law by a qualified person. This page is not that notice.'],
      },
    ],
  },
};

export async function generateMetadata({ params }: PageProps<'/[lang]/privacy'>): Promise<Metadata> {
  const lang = await readLang(params);
  return pageMetadata({ locale: lang, path: 'privacy', title: copy[lang].title, description: copy[lang].description });
}

export default async function PrivacyPage({ params }: PageProps<'/[lang]/privacy'>) {
  const lang = await readLang(params);
  return <LegalPage lang={lang} path="privacy" copy={copy[lang]} />;
}
