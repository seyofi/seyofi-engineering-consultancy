import type { Metadata } from 'next';
import Link from 'next/link';
import { QuickRequestForm } from '@/components/forms/QuickRequestForm';
import { ServicesStory } from '@/components/home/ServicesStory';
import { StyleStage } from '@/components/home/StyleStage';
import { JsonLd } from '@/components/JsonLd';
import { ProjectSheet } from '@/components/ProjectSheet';
import { RoleSymbol } from '@/components/RoleSymbol';
import { StageList } from '@/components/StageList';
import { team } from '@/content/company';
import { featuredProjects } from '@/content/projects';
import { ui } from '@/content/ui';
import { localePath } from '@/lib/i18n';
import { readLang } from '@/lib/params';
import { absoluteUrl, pageMetadata } from '@/lib/seo';

const copy = {
  ar: {
    metaTitle: 'منسوب للاستشارات الهندسية: تصميم وإشراف',
    metaDescription: 'موقع توضيحي لمكتب استشارات هندسية غير حقيقي: فحص التربة والتصميم المعماري والإنشائي والكهروميكانيكي والإشراف على التنفيذ.',
    title: 'نصمّم بهوية مدينتك، ونبقى حتى التسليم',
    intro: 'تصميم وإشراف للفلل والمباني الصغيرة والمتوسطة، وفق موجهات العمارة السعودية وكود البناء السعودي، من جهة واحدة مسؤولة.',
    browse: 'تصفّح المشاريع',
    servicesTitle: 'خدماتنا من الأساس إلى السطح',
    servicesLead: 'اطلب خدمة واحدة أو المشروع كله. نصمّم ونراجع وفق كود البناء السعودي، ولكل خدمة مخرجات مكتوبة تستلمها.',
    allServices: 'تفاصيل كل الخدمات',
    projectsTitle: 'مشاريع بلغة المخطط',
    projectsLead: 'كل مشروع تلخصه لوحة معلومات كالتي في زاوية المخطط.',
    allProjects: 'كل المشاريع',
    processTitle: 'خمس مراحل، ولك قرار في كل مرحلة',
    processLead: 'لا ننتقل إلى مرحلة قبل أن تعتمد التي قبلها.',
    allProcess: 'ماذا يحدث في كل مرحلة',
    teamTitle: 'من يعمل على مشروعك',
    teamLead: 'أربعة تخصصات تجتمع على المخطط نفسه.',
    allTeam: 'عن المكتب والفريق',
    contactTitle: 'حدّثنا عن أرضك أو مبناك',
    contactLead: 'أرسل التفاصيل الأساسية، ونحدد موعدًا لزيارة الموقع.',
    tips: ['جهّز صورة الصك أو الكروكي إن وجدت.', 'اذكر المدينة والحي ومساحة الأرض.', 'لا التزام مالي قبل عرض مكتوب توافق عليه.'],
    guided: 'تفضّل طلبًا مفصلًا خطوة بخطوة؟',
  },
  en: {
    metaTitle: 'Mansoob Engineering Consultants: design and supervision',
    metaDescription: 'Concept website for a fictional engineering consultancy: soil testing, architectural, structural and MEP design, and site supervision.',
    title: 'Your city’s character, followed to handover',
    intro: 'Design and supervision for villas and mid-size buildings, following the Saudi Architecture guidelines and the Saudi Building Code, from one accountable office.',
    browse: 'Browse projects',
    servicesTitle: 'Services, from footing to roof',
    servicesLead: 'Take one service or the whole project. We design and check to the Saudi Building Code, and each service ends in documents you keep.',
    allServices: 'All services in detail',
    projectsTitle: 'Projects, drawn up',
    projectsLead: 'Each project is summed up like the title block in the corner of a drawing.',
    allProjects: 'All projects',
    processTitle: 'Five stages, one decision from you at each',
    processLead: 'We don’t start a stage until you have approved the one before.',
    allProcess: 'What happens at each stage',
    teamTitle: 'Who works on your project',
    teamLead: 'Four disciplines working on the same drawing set.',
    allTeam: 'About the office and team',
    contactTitle: 'Tell us about your plot or building',
    contactLead: 'Send the basics and we arrange a site visit.',
    tips: ['Have the deed or plot sketch ready if you can.', 'Tell us the city, district and plot area.', 'No fees before a written offer you accept.'],
    guided: 'Prefer a detailed request, step by step?',
  },
};

const heading = 'section-title font-display font-extrabold';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const lang = await readLang(params);
  return pageMetadata({ locale: lang, path: '', title: copy[lang].metaTitle, description: copy[lang].metaDescription });
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const lang = await readLang(params);
  const t = copy[lang];

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: ui[lang].brandFull, url: absoluteUrl(localePath(lang)), inLanguage: lang }} />

      <StyleStage lang={lang}>
        <h1 className="font-display mb-4 text-[clamp(2.1rem,3.7vw,3.05rem)] leading-[1.32] font-extrabold">{t.title}</h1>
        <p className="mb-5 max-w-[32em] text-[1.05rem]">{t.intro}</p>
        <div className="flex flex-wrap gap-3">
          <Link href={localePath(lang, 'consultation')} className="btn btn-primary">
            {ui[lang].cta}
          </Link>
          <Link href={localePath(lang, 'projects')} className="btn btn-light">
            {t.browse}
          </Link>
        </div>
      </StyleStage>

      <section className="on-dark bg-pine py-14 text-surface sm:py-20" aria-labelledby="services-title">
        <div className="wrap">
          <h2 id="services-title" className={heading}>
            {t.servicesTitle}
          </h2>
          <p className="lead !mb-6 !text-mist">{t.servicesLead}</p>
          <ServicesStory lang={lang} />
          <p className="mt-8">
            <Link href={localePath(lang, 'services')} className="font-semibold underline decoration-survey decoration-2 underline-offset-4">
              {t.allServices}
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-[#f4ecdc] py-14 sm:py-20" aria-labelledby="projects-title">
        <div className="wrap">
          <h2 id="projects-title" className={heading}>
            {t.projectsTitle}
          </h2>
          <p className="lead">{t.projectsLead}</p>
          <ul className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <ProjectSheet project={project} lang={lang} />
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href={localePath(lang, 'projects')} className="link">
              {t.allProjects}
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-20" aria-labelledby="process-title">
        <div className="wrap">
          <h2 id="process-title" className={heading}>
            {t.processTitle}
          </h2>
          <p className="lead">{t.processLead}</p>
          <div className="pt-4">
            <StageList lang={lang} />
          </div>
          <p className="mt-8">
            <Link href={localePath(lang, 'process')} className="link">
              {t.allProcess}
            </Link>
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="team-title">
        <div className="wrap">
          <h2 id="team-title" className={heading}>
            {t.teamTitle}
          </h2>
          <p className="lead">{t.teamLead}</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <li key={member.key} className="border-t-4 border-pine bg-surface p-5">
                <RoleSymbol role={member.key} />
                <h3 className="font-display mt-4 mb-2 text-[1.1rem] font-semibold">{member.role[lang]}</h3>
                <p className="text-[0.93rem] text-moss">{member.summary[lang]}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href={localePath(lang, 'about')} className="link">
              {t.allTeam}
            </Link>
          </p>
        </div>
      </section>

      <section className="on-dark bg-pine py-14 text-surface sm:py-20" aria-labelledby="contact-title">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          <div>
            <h2 id="contact-title" className={heading}>
              {t.contactTitle}
            </h2>
            <p className="lead !text-mist">{t.contactLead}</p>
            <ul className="border-t border-pine-line">
              {t.tips.map((tip) => (
                <li key={tip} className="border-b border-pine-line py-3">
                  {tip}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              {t.guided}{' '}
              <Link href={localePath(lang, 'consultation')} className="font-semibold underline underline-offset-4">
                {ui[lang].cta}
              </Link>
            </p>
          </div>
          <QuickRequestForm lang={lang} />
        </div>
      </section>
    </>
  );
}
