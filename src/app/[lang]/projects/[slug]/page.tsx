import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/CtaBand';
import { PageHead } from '@/components/PageHead';
import { PlanDrawing } from '@/components/PlanDrawing';
import { TitleBlock } from '@/components/ProjectSheet';
import { getProject, projects } from '@/content/projects';
import { getService } from '@/content/services';
import { ui } from '@/content/ui';
import { localePath } from '@/lib/i18n';
import { readLang } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';

const copy = {
  ar: {
    brief: 'المطلوب',
    challenge: 'ما كان صعبًا',
    work: 'ما فعلناه',
    handover: 'ما استلمه المالك',
    services: 'الخدمات في هذا المشروع',
    plan: 'مخطط أفقي مبسط:',
    others: 'مشاريع أخرى',
  },
  en: {
    brief: 'The brief',
    challenge: 'The difficulty',
    work: 'What we did',
    handover: 'What the owner received',
    services: 'Services on this project',
    plan: 'Simplified floor plan:',
    others: 'Other projects',
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/projects/[slug]'>): Promise<Metadata> {
  const lang = await readLang(params);
  const project = getProject((await params).slug);
  if (!project) notFound();
  return pageMetadata({
    locale: lang,
    path: `projects/${project.slug}`,
    title: project.name[lang],
    description: `${ui[lang].illustrative}. ${project.brief[lang]}`,
  });
}

export default async function ProjectPage({ params }: PageProps<'/[lang]/projects/[slug]'>) {
  const lang = await readLang(params);
  const project = getProject((await params).slug);
  if (!project) notFound();
  const t = copy[lang];

  const index = projects.indexOf(project);
  const others = [1, 2].map((step) => projects[(index + step) % projects.length]!);

  return (
    <>
      <PageHead
        lang={lang}
        title={project.name[lang]}
        intro={project.brief[lang]}
        crumbs={[
          { name: ui[lang].projects, path: 'projects' },
          { name: project.name[lang], path: `projects/${project.slug}` },
        ]}
      >
        <p className="mt-4 inline-block bg-surface px-3 py-1 font-semibold text-survey">{ui[lang].illustrative}</p>
      </PageHead>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        <figure className="self-start border-2 border-pine bg-surface">
          <PlanDrawing project={project} label={`${t.plan} ${project.name[lang]}`} />
          <div className="border-t-2 border-pine">
            <TitleBlock project={project} lang={lang} />
          </div>
        </figure>

        <div className="grid content-start gap-8">
          <section>
            <h2 className="text-xl font-bold">{t.challenge}</h2>
            <p className="mt-2">{project.challenge[lang]}</p>
          </section>
          <section>
            <h2 className="text-xl font-bold">{t.work}</h2>
            <ul className="mt-2 border-t-[1.5px] border-concrete">
              {project.work[lang].map((item) => (
                <li key={item} className="border-b-[1.5px] border-concrete py-2.5">
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-bold">{t.handover}</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {project.handover[lang].map((item) => (
                <li key={item} className="border-[1.5px] border-pine bg-surface px-3 py-1 text-[0.93rem]">
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-bold">{t.services}</h2>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {project.services.map((key) => (
                <li key={key}>
                  <Link href={localePath(lang, `services#${key}`)} className="link inline-block py-1">
                    {getService(key).name[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="border-t-2 border-pine bg-surface py-10" aria-labelledby="others-title">
        <div className="wrap">
          <h2 id="others-title" className="mb-3 text-xl font-bold">
            {t.others}
          </h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={localePath(lang, `projects/${other.slug}`)} className="link inline-block py-1">
                  {other.name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
