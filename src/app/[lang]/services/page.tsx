import type { Metadata } from 'next';
import Link from 'next/link';
import { ExplodedBuilding } from '@/components/home/ExplodedBuilding';
import { CtaBand } from '@/components/CtaBand';
import { PageHead } from '@/components/PageHead';
import { getProject } from '@/content/projects';
import { services } from '@/content/services';
import { ui } from '@/content/ui';
import { localePath } from '@/lib/i18n';
import { readLang } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';

const copy = {
  ar: {
    title: 'الخدمات',
    intro: 'ست خدمات تغطي المبنى من تربته إلى سطحه. اطلب واحدة منها أو اجمعها.',
    description: 'فحص التربة والتصميم المعماري والإنشائي والكهروميكانيكي والعزل والإشراف: متى تحتاج كل خدمة وماذا تستلم.',
    jump: 'انتقل إلى خدمة',
    needed: 'متى تحتاجها',
    from: 'ما نحتاجه منك',
    receive: 'ما تستلمه',
    drawing: 'رسم مبنى مفكك إلى طبقات، والمضيء منه ما تخصه خدمة',
    ask: 'اطلب هذه الخدمة',
    example: 'مثال توضيحي:',
  },
  en: {
    title: 'Services',
    intro: 'Six services that cover a building from its ground to its roof. Take one or combine them.',
    description: 'Soil testing, architectural, structural and MEP design, insulation and supervision: when you need each and what you receive.',
    jump: 'Jump to a service',
    needed: 'When you need it',
    from: 'What we need from you',
    receive: 'What you receive',
    drawing: 'A building taken apart in layers, lit where this service works:',
    ask: 'Request this service',
    example: 'Illustrative example:',
  },
};

export async function generateMetadata({ params }: PageProps<'/[lang]/services'>): Promise<Metadata> {
  const lang = await readLang(params);
  return pageMetadata({ locale: lang, path: 'services', title: copy[lang].title, description: copy[lang].description });
}

export default async function ServicesPage({ params }: PageProps<'/[lang]/services'>) {
  const lang = await readLang(params);
  const t = copy[lang];

  return (
    <>
      <PageHead lang={lang} title={t.title} intro={t.intro} crumbs={[{ name: ui[lang].services, path: 'services' }]}>
        <nav aria-label={t.jump} className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {services.map((service) => (
              <li key={service.key}>
                <a href={`#${service.key}`} className="inline-flex min-h-11 items-center border-[1.5px] border-pine bg-surface px-3.5 text-[0.93rem] font-medium text-pine hover:bg-mist">
                  {service.name[lang]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>

      <div className="wrap py-12">
        {services.map((service) => {
          const example = getProject(service.example)!;
          return (
            <section key={service.key} id={service.key} aria-labelledby={`${service.key}-title`} className="grid gap-6 border-b-2 border-pine py-10 first:pt-0 last:border-b-0 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,6fr)] lg:gap-8">
              <div className="self-start bg-pine p-3">
                <ExplodedBuilding active={service.key} spread label={`${t.drawing} ${service.name[lang]}`} className="h-56 w-auto max-w-full lg:h-72" />
              </div>
              <div>
                <p className="level-mark flex items-center gap-2 font-semibold">
                  <span className="ltr">{service.level}</span>
                </p>
                <h2 id={`${service.key}-title`} className="mt-2 text-2xl font-bold">
                  {service.name[lang]}
                </h2>
                <p className="mt-2 text-moss">{service.summary[lang]}</p>
                <Link href={`${localePath(lang, 'consultation')}?service=${service.key}`} className="btn btn-small mt-5 bg-surface">
                  {t.ask}
                </Link>
              </div>
              <dl className="grid content-start border-2 border-pine bg-surface sm:grid-cols-2">
                <div className="border-b-[1.5px] border-pine p-5 sm:border-e-[1.5px]">
                  <dt className="font-bold">{t.needed}</dt>
                  <dd className="mt-1 text-[0.95rem] text-moss">{service.needed[lang]}</dd>
                </div>
                <div className="border-b-[1.5px] border-pine p-5">
                  <dt className="font-bold">{t.from}</dt>
                  <dd className="mt-1 text-[0.95rem] text-moss">{service.from[lang]}</dd>
                </div>
                <div className="p-5 sm:col-span-2">
                  <dt className="font-bold">{t.receive}</dt>
                  <dd className="mt-1">
                    <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[0.95rem]">
                      {service.deliverables[lang].map((item) => (
                        <li key={item} className="before:me-2 before:inline-block before:h-0.5 before:w-2.5 before:bg-survey before:align-middle before:content-['']">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[0.9rem] text-moss">
                      {t.example}{' '}
                      <Link href={localePath(lang, `projects/${example.slug}`)} className="link">
                        {example.name[lang]}
                      </Link>
                    </p>
                  </dd>
                </div>
              </dl>
            </section>
          );
        })}
      </div>

      <CtaBand lang={lang} />
    </>
  );
}
