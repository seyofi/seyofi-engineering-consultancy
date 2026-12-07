import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { PageHead } from '@/components/PageHead';
import { commitments } from '@/content/company';
import { questions, stages } from '@/content/process';
import { ui } from '@/content/ui';
import { readLang } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';

const copy = {
  ar: {
    title: 'مراحل العمل',
    intro: 'خمس مراحل بالترتيب. في كل مرحلة تعرف ما نطلبه منك، وما تستلمه، وما تعتمده.',
    description: 'من دراسة الموقع إلى التسليم: ماذا يحدث في كل مرحلة وما دور المالك فيها.',
    yours: 'منك',
    receive: 'لك',
    approve: 'تعتمد',
    promises: 'ما نلتزم به',
    questions: 'أسئلة قبل البدء',
  },
  en: {
    title: 'Process',
    intro: 'Five stages, in order. At each one you know what we ask of you, what you receive and what you approve.',
    description: 'From site study to handover: what happens at each stage and the owner’s part in it.',
    yours: 'From you',
    receive: 'For you',
    approve: 'You approve',
    promises: 'What we commit to',
    questions: 'Questions before you start',
  },
};

export async function generateMetadata({ params }: PageProps<'/[lang]/process'>): Promise<Metadata> {
  const lang = await readLang(params);
  return pageMetadata({ locale: lang, path: 'process', title: copy[lang].title, description: copy[lang].description });
}

export default async function ProcessPage({ params }: PageProps<'/[lang]/process'>) {
  const lang = await readLang(params);
  const t = copy[lang];

  return (
    <>
      <PageHead lang={lang} title={t.title} intro={t.intro} crumbs={[{ name: ui[lang].process, path: 'process' }]} />

      <ol className="wrap py-12">
        {stages.map((stage, index) => (
          <li key={stage.name.en} className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-4">
            {/* The number and the line that joins it to the next stage. */}
            <div aria-hidden="true" className="flex flex-col items-center">
              <span className="grid size-[38px] shrink-0 place-items-center rounded-full border-2 border-pine bg-surface font-bold">{index + 1}</span>
              {index < stages.length - 1 ? <span className="w-[3px] grow bg-pine" /> : null}
            </div>
            <div className="pb-10">
              <h2 className="text-2xl font-bold">{stage.name[lang]}</h2>
              <p className="mt-1 max-w-[46em] text-moss">{stage.summary[lang]}</p>
              <dl className="mt-4 grid border-2 border-pine bg-surface md:grid-cols-3">
                <div className="border-b-[1.5px] border-pine p-4 md:border-e-[1.5px] md:border-b-0">
                  <dt className="font-bold">{t.yours}</dt>
                  <dd className="text-[0.95rem]">{stage.yours[lang]}</dd>
                </div>
                <div className="border-b-[1.5px] border-pine p-4 md:border-e-[1.5px] md:border-b-0">
                  <dt className="font-bold">{t.receive}</dt>
                  <dd className="text-[0.95rem]">{stage.receive[lang]}</dd>
                </div>
                <div className="p-4">
                  <dt className="font-bold text-survey">{t.approve}</dt>
                  <dd className="text-[0.95rem]">{stage.approve[lang]}</dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ol>

      <section className="border-y-2 border-pine bg-surface py-14" aria-labelledby="promises-title">
        <div className="wrap">
          <h2 id="promises-title" className="section-title">
            {t.promises}
          </h2>
          <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {commitments.map((item) => (
              <li key={item.title.en} className="border-s-[3px] border-survey ps-4">
                <h3 className="text-lg font-bold">{item.title[lang]}</h3>
                <p className="text-moss">{item.body[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14" aria-labelledby="questions-title">
        <div className="wrap">
          <h2 id="questions-title" className="section-title mb-6">
            {t.questions}
          </h2>
          <div className="max-w-[760px] border-t-2 border-pine">
            {questions.map((item) => (
              <details key={item.q.en} className="group border-b-[1.5px] border-pine">
                <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q[lang]}
                  <span aria-hidden="true" className="text-2xl leading-none text-survey group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-4 text-moss">{item.a[lang]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
