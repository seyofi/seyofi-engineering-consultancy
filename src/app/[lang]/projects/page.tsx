import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { PageHead } from '@/components/PageHead';
import { ProjectsBrowser } from '@/components/ProjectsBrowser';
import { ui } from '@/content/ui';
import { readLang } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';

const copy = {
  ar: {
    title: 'المشاريع',
    intro: 'مشاريع توضيحية تبيّن كيف نفكر في أنواع مختلفة من المباني. لا يمثل أي منها عميلًا حقيقيًا.',
    description: 'مشاريع توضيحية سكنية وتجارية وصناعية وإضافات، لكل منها لوحة معلومات ومخطط مبسط.',
  },
  en: {
    title: 'Projects',
    intro: 'Illustrative projects showing how we think about different kinds of building. None is a real client.',
    description: 'Illustrative residential, commercial, industrial and extension projects, each with a title block and a simplified plan.',
  },
};

export async function generateMetadata({ params }: PageProps<'/[lang]/projects'>): Promise<Metadata> {
  const lang = await readLang(params);
  return pageMetadata({ locale: lang, path: 'projects', title: copy[lang].title, description: copy[lang].description });
}

export default async function ProjectsPage({ params }: PageProps<'/[lang]/projects'>) {
  const lang = await readLang(params);
  const t = copy[lang];

  return (
    <>
      <PageHead lang={lang} title={t.title} intro={t.intro} crumbs={[{ name: ui[lang].projects, path: 'projects' }]} />
      <div className="wrap py-12">
        <ProjectsBrowser lang={lang} />
      </div>
      <CtaBand lang={lang} />
    </>
  );
}
