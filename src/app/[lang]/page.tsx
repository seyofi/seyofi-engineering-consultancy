import type { Metadata } from 'next';
import Link from 'next/link';
import { BuildingSection } from '@/components/BuildingSection';
import { QuickRequestForm } from '@/components/forms/QuickRequestForm';
import { JsonLd } from '@/components/JsonLd';
import { ProjectSheet } from '@/components/ProjectSheet';
import { StageList } from '@/components/StageList';
import { team } from '@/content/company';
import { featuredProjects } from '@/content/projects';
import { services } from '@/content/services';
import { ui } from '@/content/ui';
import { localePath } from '@/lib/i18n';
import { readLang } from '@/lib/params';
import { absoluteUrl, pageMetadata } from '@/lib/seo';

const copy = {
  ar: {
    metaTitle: 'منسوب للاستشارات الهندسية: تصميم وإشراف',
    metaDescription: 'موقع توضيحي لمكتب استشارات هندسية غير حقيقي: فحص التربة والتصميم المعماري والإنشائي والكهروميكانيكي والإشراف على التنفيذ.',
    title: 'نصمّم مبناك، ونبقى معه حتى التسليم',
    intro: 'فحص التربة والتصميم والإشراف على التنفيذ للفلل والمباني الصغيرة والمتوسطة، من جهة واحدة مسؤولة.',
    browse: 'تصفّح المشاريع',
    servicesTitle: 'خدماتنا من الأساس إلى السطح',
    servicesLead: 'اطلب خدمة واحدة أو المشروع كله. لكل خدمة مخرجات مكتوبة تستلمها.',
    receive: 'ما تستلمه',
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
    title: 'We design your building and stay until handover',
    intro: 'Soil testing, design and site supervision for villas and small to mid-size buildings, from one accountable office.',
    browse: 'Browse projects',
    servicesTitle: 'Services, from footing to roof',
    servicesLead: 'Take one service or the whole project. Each one ends in documents you keep.',
    receive: 'What you receive',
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

      <div className="grid-paper border-b-2 border-pine">
        <div className="wrap grid items-center gap-10 py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-14">
          <div>
            <h1 className="mb-5 text-[clamp(2.2rem,4.4vw,3.7rem)] font-bold">{t.title}</h1>
            <p className="mb-7 max-w-[34em] text-lg text-moss">{t.intro}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={localePath(lang, 'consultation')} className="btn btn-primary">
                {ui[lang].cta}
              </Link>
              <Link href={localePath(lang, 'projects')} className="btn bg-surface">
                {t.browse}
              </Link>
            </div>
          </div>
          <BuildingSection lang={lang} />
        </div>
      </div>

      <section className="py-14 sm:py-20" aria-labelledby="services-title">
        <div className="wrap">
          <h2 id="services-title" className="section-title">
            {t.servicesTitle}
          </h2>
          <p className="lead">{t.servicesLead}</p>
          <ul className="border-t-2 border-pine">
            {services.map((service) => (
              <li
                key={service.key}
                className="grid grid-cols-[96px_minmax(0,1fr)] gap-x-6 gap-y-2 border-b-[1.5px] border-concrete py-6 lg:grid-cols-[140px_minmax(0,3fr)_minmax(0,4fr)_minmax(0,3fr)]"
              >
                {service.key === 'supervision' ? (
                  <span aria-hidden="true" className="ms-1.5 w-0.5 self-stretch bg-survey" />
                ) : (
                  <span className="level-mark flex items-center gap-2 self-start text-[1.05rem] font-semibold">
                    <span className="ltr">{service.level}</span>
                  </span>
                )}
                <h3 className="text-xl font-bold">
                  <Link href={localePath(lang, `services#${service.key}`)} className="hover:text-survey">
                    {service.name[lang]}
                  </Link>
                </h3>
                <p className="col-start-2 text-moss lg:col-start-auto">{service.summary[lang]}</p>
                <ul aria-label={t.receive} className="col-start-2 text-[0.92rem] lg:col-start-auto">
                  {service.deliverables[lang].map((item) => (
                    <li key={item} className="before:me-2 before:inline-block before:h-0.5 before:w-2.5 before:bg-pine before:align-middle before:content-['']">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href={localePath(lang, 'services')} className="link">
              {t.allServices}
            </Link>
          </p>
        </div>
      </section>

      <section className="border-y-2 border-pine bg-surface py-14 sm:py-20" aria-labelledby="projects-title">
        <div className="wrap">
          <h2 id="projects-title" className="section-title">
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

      <section className="py-14 sm:py-20" aria-labelledby="process-title">
        <div className="wrap">
          <h2 id="process-title" className="section-title">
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

      <section className="pb-14 sm:pb-20" aria-labelledby="team-title">
        <div className="wrap">
          <h2 id="team-title" className="section-title">
            {t.teamTitle}
          </h2>
          <p className="lead">{t.teamLead}</p>
          <ul className="grid gap-px border-2 border-pine bg-pine sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <li key={member.key} className="bg-surface p-5">
                <h3 className="mb-2 text-[1.05rem] font-bold">{member.role[lang]}</h3>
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
            <h2 id="contact-title" className="section-title">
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
