'use client';

import { useState } from 'react';
import { cityLabels, filterProjects, type ProjectCity, projectCities, projects, type ProjectType, projectTypes, typeLabels } from '@/content/projects';
import type { Locale } from '@/lib/i18n';
import { ProjectSheet } from './ProjectSheet';

const copy = {
  ar: {
    filter: 'تصفية المشاريع',
    type: 'نوع المشروع',
    city: 'المدينة',
    all: 'الكل',
    count: (n: number) => (n === 1 ? 'مشروع واحد' : n === 2 ? 'مشروعان' : `${n} مشاريع`),
    none: 'لا توجد مشاريع بهذا الاختيار',
    noneBody: 'جرّب مدينة أو نوعًا آخر، أو أظهر كل المشاريع.',
    reset: 'أظهر الكل',
  },
  en: {
    filter: 'Filter projects',
    type: 'Project type',
    city: 'City',
    all: 'All',
    count: (n: number) => (n === 1 ? '1 project' : `${n} projects`),
    none: 'No projects match that choice',
    noneBody: 'Try another city or type, or show every project.',
    reset: 'Show all',
  },
};

export function ProjectsBrowser({ lang }: { lang: Locale }) {
  const [type, setType] = useState<ProjectType | 'all'>('all');
  const [city, setCity] = useState<ProjectCity | 'all'>('all');
  const t = copy[lang];
  const shown = filterProjects(projects, type, city);

  return (
    <>
      <fieldset className="mb-8 flex flex-wrap items-end gap-4">
        <legend className="sr-only">{t.filter}</legend>
        <label className="grid gap-1 text-[0.93rem] font-medium">
          {t.type}
          <select className="field min-w-[200px]" value={type} onChange={(event) => setType(event.target.value as ProjectType | 'all')}>
            <option value="all">{t.all}</option>
            {projectTypes.map((key) => (
              <option key={key} value={key}>
                {typeLabels[key][lang]}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-[0.93rem] font-medium">
          {t.city}
          <select className="field min-w-[200px]" value={city} onChange={(event) => setCity(event.target.value as ProjectCity | 'all')}>
            <option value="all">{t.all}</option>
            {projectCities.map((key) => (
              <option key={key} value={key}>
                {cityLabels[key][lang]}
              </option>
            ))}
          </select>
        </label>
        <p role="status" className="py-3 font-semibold">
          {shown.length > 0 ? t.count(shown.length) : t.none}
        </p>
      </fieldset>

      {shown.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((project) => (
            <li key={project.slug}>
              <ProjectSheet project={project} lang={lang} headingLevel={2} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="border-2 border-dashed border-pine bg-surface px-6 py-12 text-center">
          <p className="text-lg font-bold">{t.none}</p>
          <p className="mt-1 text-moss">{t.noneBody}</p>
          <button
            type="button"
            className="btn btn-small mt-5"
            onClick={() => {
              setType('all');
              setCity('all');
            }}
          >
            {t.reset}
          </button>
        </div>
      )}
    </>
  );
}
