import { stages } from '@/content/process';
import type { Locale } from '@/lib/i18n';

const approve = { ar: 'تعتمد:', en: 'You approve:' };

/** The five stages in a row: numbered because they happen in order. */
export function StageList({ lang }: { lang: Locale }) {
  return (
    <ol className="grid gap-8 lg:grid-cols-5 lg:gap-0">
      {stages.map((stage, index) => (
        <li key={stage.name.en} className="relative border-t-[3px] border-pine pe-4 pt-4">
          <span aria-hidden="true" className="absolute start-0 -top-[19px] grid size-[34px] place-items-center rounded-full border-2 border-pine bg-paper font-bold">
            {index + 1}
          </span>
          <h3 className="mt-3.5 mb-2 text-[1.05rem] font-bold">{stage.name[lang]}</h3>
          <p className="mb-2.5 text-[0.93rem] text-moss">{stage.summary[lang]}</p>
          <p className="border-s-[3px] border-survey ps-2.5 text-[0.85rem]">
            {approve[lang]} {stage.approve[lang]}
          </p>
        </li>
      ))}
    </ol>
  );
}
