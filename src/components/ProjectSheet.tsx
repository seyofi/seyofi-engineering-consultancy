/* A project summed up like the title block in the corner of a drawing. */
import Link from 'next/link';
import { cityLabels, type Project, typeLabels } from '@/content/projects';
import { ui } from '@/content/ui';
import { formatNumber } from '@/lib/format';
import { type Locale, localePath } from '@/lib/i18n';
import { PlanDrawing } from './PlanDrawing';

export function TitleBlock({ project, lang }: { project: Project; lang: Locale }) {
  const t = ui[lang];
  const rows = [
    [t.type, typeLabels[project.type][lang]],
    [t.area, `${formatNumber(project.area)} ${t.sqm}`],
    [t.city, cityLabels[project.city][lang]],
    [t.scope, project.scope[lang]],
  ];
  return (
    <dl className="grid grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label} className="border-b border-concrete px-3.5 py-2 odd:border-e">
          <dt className="text-[0.76rem] text-moss">{label}</dt>
          <dd className="text-[0.95rem] font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProjectSheet({ project, lang, headingLevel = 3 }: { project: Project; lang: Locale; headingLevel?: 2 | 3 }) {
  const t = ui[lang];
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const planLabel = `${lang === 'ar' ? 'مخطط أفقي مبسط:' : 'Simplified floor plan:'} ${project.name[lang]}`;

  return (
    <article className="relative flex h-full flex-col border-2 border-pine bg-surface focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-pine hover:bg-paper">
      <PlanDrawing plan={project.plan} label={planLabel} className="p-4" />
      <Heading className="border-t-2 border-pine px-3.5 py-3 text-xl font-bold">
        {/* The link covers the whole sheet. */}
        <Link href={localePath(lang, `projects/${project.slug}`)} className="after:absolute after:inset-0 focus-visible:outline-none">
          {project.name[lang]}
        </Link>
      </Heading>
      <div className="mt-auto border-t-[1.5px] border-pine">
        <TitleBlock project={project} lang={lang} />
      </div>
      <p className="border-t-[1.5px] border-pine px-3.5 py-2 text-[0.85rem] font-semibold text-survey">{t.illustrative}</p>
    </article>
  );
}
