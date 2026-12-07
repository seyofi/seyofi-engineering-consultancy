/* The building section, drawn like a construction drawing. Decorative: the
   buttons beside it carry the same information as text. */
import type { ServiceKey } from '@/content/services';

export const VIEW_HEIGHT = 540;

export const levels: { key: ServiceKey; y: number; height: number }[] = [
  { key: 'roof', y: 70, height: 52 },
  { key: 'mep', y: 122, height: 100 },
  { key: 'structure', y: 222, height: 100 },
  { key: 'arch', y: 322, height: 100 },
  { key: 'soil', y: 422, height: 100 },
];

const ink = 'var(--color-pine)';
const red = 'var(--color-survey)';

const stairsUp = `M372 422${'v-9h7.8'.repeat(10)}`;
const stairsBack = `M450 322${'v-9h-7.8'.repeat(10)}`;

function Window({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g fill="none" stroke={ink} strokeWidth="1.4">
      <rect x={x} y={y} width={w} height={h} />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} />
    </g>
  );
}

function Person({ x, ground }: { x: number; ground: number }) {
  return (
    <g fill={ink}>
      <circle cx={x} cy={ground - 46} r="6" />
      <path d={`M${x - 7} ${ground - 37}h14l-2 20h-2.5l-1 17h-3l-1-17h-2.5Z`} />
    </g>
  );
}

export function BuildingDrawing({ active }: { active?: ServiceKey }) {
  return (
    <svg viewBox={`0 0 520 ${VIEW_HEIGHT}`} aria-hidden="true" className="h-auto w-full" direction="ltr">
      {Array.from({ length: 34 }, (_, i) => (
        <line key={i} x1={8 + i * 15} y1="522" x2={28 + i * 15} y2="436" stroke="var(--color-moss)" strokeWidth=".8" opacity=".45" />
      ))}
      {levels.map(({ key, y, height }) => (
        <rect
          key={key}
          x="60"
          y={y}
          width="410"
          height={height}
          fill={red}
          data-band={key}
          className={`transition-opacity duration-200 ${active === key ? 'opacity-15' : 'opacity-0'}`}
        />
      ))}

      {/* ground and foundations */}
      <line x1="0" y1="422" x2="520" y2="422" stroke={ink} strokeWidth="2.6" />
      <g fill={ink}>
        <rect x="70" y="422" width="10" height="70" />
        <rect x="450" y="422" width="10" height="70" />
        <rect x="262" y="422" width="9" height="70" />
        <rect x="52" y="492" width="46" height="14" />
        <rect x="243" y="492" width="47" height="14" />
        <rect x="432" y="492" width="46" height="14" />
        <rect x="70" y="480" width="390" height="5" />
        {/* slabs, columns, parapets */}
        {[112, 217, 317, 417].map((y) => (
          <rect key={y} x="70" y={y} width="390" height="10" />
        ))}
        <rect x="70" y="122" width="9" height="295" />
        <rect x="451" y="122" width="9" height="295" />
        <rect x="262" y="122" width="9" height="295" />
        <rect x="358" y="222" width="9" height="195" />
        <rect x="70" y="84" width="8" height="28" />
        <rect x="452" y="84" width="8" height="28" />
      </g>

      {/* roof plant, ducts and pipes */}
      <g fill="none" stroke={ink} strokeWidth="1.4">
        <path d="M300 112V76h74v36M312 76V62h20v14" />
        <path d="M120 112 150 90h66v22" />
        <path d="M126 108 150 91M144 108l22-17M166 108l22-17M188 108l22-17" />
        <path d="M92 134h150v12H92zM132 146v10h18v-10M196 146v10h18v-10M282 134h150v12H282zM322 146v10h18v-10M386 146v10h18v-10" />
        <path d="M340 122v12M180 122v12" />
        <circle cx="436" cy="190" r="9" />
        <path d="M436 199v18M445 190h6" />
      </g>

      <Window x={96} y={168} w={54} h={34} />
      <Window x={172} y={168} w={54} h={34} />
      <Window x={96} y={252} w={54} h={46} />
      <Window x={172} y={252} w={54} h={46} />
      <Window x={288} y={252} w={44} h={46} />
      <Window x={96} y={342} w={128} h={75} />

      <g fill="none" stroke={ink} strokeWidth="1.4">
        <path d={stairsUp} />
        <path d={stairsBack} />
        <path d="M285 417v-24h52v24M285 402h52M300 393v-9h22v9" />
        <circle cx="30" cy="372" r="24" />
        <path d="M30 396v26M30 386l-11-12M30 378l9-10" />
      </g>
      <Person x={244} ground={417} />
      <Person x={318} ground={217} />

      {/* the dimension line: supervision spans every level */}
      <g stroke={red} strokeWidth="1.8" fill="none">
        <path d="M498 70V506" />
        <path d="M490 78l16-16M490 514l16-16" />
        <path d="M466 70h40M466 506h40" strokeDasharray="3 4" />
      </g>
    </svg>
  );
}
