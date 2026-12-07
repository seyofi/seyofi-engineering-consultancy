import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { PageHead } from '@/components/PageHead';
import { RoleSymbol } from '@/components/RoleSymbol';
import { commitments, team } from '@/content/company';
import { ui } from '@/content/ui';
import { readLang } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';

const copy = {
  ar: {
    title: 'من نحن',
    intro: 'مكتب افتراضي صغير يجمع التصميم والإشراف، حتى لا يضيع السؤال بين من رسم ومن نفّذ.',
    description: 'تعرّف على أسلوب عمل منسوب (منشأة توضيحية) والتخصصات الأربعة التي تعمل على كل مشروع.',
    why: 'لماذا «منسوب»',
    whyBody: [
      'المنسوب في المخطط هو ارتفاع كل عنصر عن نقطة الصفر. منه يقيس الجميع، ولا يختلفون.',
      'نريد للمالك نقطة صفر مثلها: ورقة واحدة تقول ما اتفقنا عليه، ومخططات منسقة يقرأها المقاول دون تخمين.',
    ],
    scopeTitle: 'ما نعمله وما لا نعمله',
    does: 'نعمله',
    doesList: ['الفلل والمباني السكنية الصغيرة', 'المباني التجارية والصناعية المتوسطة', 'تقييم المباني القائمة والإضافات'],
    doesNot: 'لا نعمله',
    doesNotList: ['المقاولة أو التنفيذ بأنفسنا', 'بيع مواد البناء أو أخذ عمولة عليها', 'اعتماد عمل لم نره'],
    team: 'من يعمل على مشروعك',
    teamLead: 'نعرض الأدوار لا الأشخاص، لأن المنشأة غير حقيقية.',
    owns: 'مسؤول عن',
    promises: 'ما نلتزم به',
  },
  en: {
    title: 'About',
    intro: 'A small fictional office that designs and supervises, so no question falls between whoever drew it and whoever built it.',
    description: 'How Mansoob (an illustrative firm) works, and the four disciplines on every project.',
    why: 'Why “Mansoob”',
    whyBody: [
      'On a drawing, a mansoob is a level: the height of each element above one zero point. Everyone measures from it, so nobody argues.',
      'We want owners to have the same: one page that says what was agreed, and coordinated drawings a contractor can read without guessing.',
    ],
    scopeTitle: 'What we do and what we don’t',
    does: 'We do',
    doesList: ['Villas and small residential buildings', 'Mid-size commercial and industrial buildings', 'Assessments of existing buildings and extensions'],
    doesNot: 'We don’t',
    doesNotList: ['Build the project ourselves', 'Sell materials or take commission on them', 'Sign off work we have not seen'],
    team: 'Who works on your project',
    teamLead: 'Roles rather than people, because the firm is not real.',
    owns: 'Responsible for',
    promises: 'What we commit to',
  },
};

export async function generateMetadata({ params }: PageProps<'/[lang]/about'>): Promise<Metadata> {
  const lang = await readLang(params);
  return pageMetadata({ locale: lang, path: 'about', title: copy[lang].title, description: copy[lang].description });
}

export default async function AboutPage({ params }: PageProps<'/[lang]/about'>) {
  const lang = await readLang(params);
  const t = copy[lang];

  return (
    <>
      <PageHead lang={lang} title={t.title} intro={t.intro} crumbs={[{ name: ui[lang].about, path: 'about' }]} />

      <div className="wrap grid gap-10 py-14 lg:grid-cols-2 lg:gap-16">
        <section>
          <h2 className="section-title">{t.why}</h2>
          {t.whyBody.map((paragraph) => (
            <p key={paragraph} className="mt-3 max-w-[36em]">
              {paragraph}
            </p>
          ))}
        </section>
        <section>
          <h2 className="section-title">{t.scopeTitle}</h2>
          <div className="mt-3 grid border-2 border-pine bg-surface sm:grid-cols-2">
            <div className="border-b-[1.5px] border-pine p-5 sm:border-e-[1.5px] sm:border-b-0">
              <h3 className="font-bold">{t.does}</h3>
              <ul className="mt-2 grid gap-2 text-[0.95rem]">
                {t.doesList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-survey">{t.doesNot}</h3>
              <ul className="mt-2 grid gap-2 text-[0.95rem]">
                {t.doesNotList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <section className="border-y-2 border-pine bg-surface py-14" aria-labelledby="team-title">
        <div className="wrap">
          <h2 id="team-title" className="section-title">
            {t.team}
          </h2>
          <p className="lead">{t.teamLead}</p>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <li key={member.key} className="border-2 border-pine">
                <div className="grid-paper grid place-items-center border-b-2 border-pine py-6">
                  <RoleSymbol role={member.key} />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold">{member.role[lang]}</h3>
                  <p className="mt-1 text-[0.93rem] text-moss">{member.summary[lang]}</p>
                  <p className="mt-3 text-[0.82rem] font-semibold">{t.owns}</p>
                  <ul className="text-[0.9rem]">
                    {member.owns[lang].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14" aria-labelledby="promises-title">
        <div className="wrap">
          <h2 id="promises-title" className="section-title mb-6">
            {t.promises}
          </h2>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {commitments.map((item) => (
              <li key={item.title.en} className="border-s-[3px] border-survey ps-4">
                <h3 className="text-lg font-bold">{item.title[lang]}</h3>
                <p className="text-moss">{item.body[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
