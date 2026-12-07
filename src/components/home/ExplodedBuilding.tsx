/* The building taken apart in isometric view: one floating layer per service,
   and the red dimension line of supervision running past all of them. */
import type { ReactNode } from 'react';
import type { ServiceKey } from '@/content/services';

const S = 1.35;
const OX = 196;
const OY = 436;

/** x runs down to the right, y down to the left, z up. */
const at = (x: number, y: number, z: number) => `${(OX + (x - y) * 0.866 * S).toFixed(1)},${(OY + ((x + y) * 0.5 - z) * S).toFixed(1)}`;
const face = (points: [number, number, number][]) => points.map(([x, y, z]) => at(x, y, z)).join(' ');

type Tone = [top: string, right: string, left: string];

function Box({ x, y, z, w, d, h, tone }: { x: number; y: number; z: number; w: number; d: number; h: number; tone: Tone }) {
  return (
    <g>
      <polygon points={face([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={tone[2]} />
      <polygon points={face([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={tone[1]} />
      <polygon points={face([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={tone[0]} />
    </g>
  );
}

const line = (points: [number, number, number][], stroke: string, width: number) => (
  <polyline points={face(points)} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
);

const earth: Tone = ['#c9a06a', '#a47a4b', '#8b6540'];
const concrete: Tone = ['#e4e9e6', '#b3bdb9', '#929e99'];
const plaster: Tone = ['#fcf7ea', '#ddd0b3', '#c5b696'];
const clay: Tone = ['#d99c68', '#a96f43', '#8f5a33'];

const grid = (xs: number[], ys: number[]) => xs.flatMap((x) => ys.map((y) => [x, y] as const)).sort((a, b) => a[0] + a[1] - (b[0] + b[1]));

const layers: { key: ServiceKey; stacked: number; draw: ReactNode }[] = [
  {
    key: 'soil',
    stacked: 0,
    draw: (
      <>
        <Box x={-10} y={-10} z={-48} w={220} d={160} h={44} tone={earth} />
        {[-34, -20].map((z) => (
          <g key={z} opacity="0.5">
            {line([[-10, 150, z], [210, 150, z], [210, -10, z]], '#5f4226', 1.5)}
          </g>
        ))}
        {grid([10, 94, 178], [10, 118]).map(([x, y]) => (
          <Box key={`${x}-${y}`} x={x} y={y} z={-4} w={22} d={22} h={9} tone={concrete} />
        ))}
      </>
    ),
  },
  {
    key: 'arch',
    stacked: 34,
    draw: (
      <>
        <Box x={0} y={0} z={42} w={200} d={140} h={5} tone={['#e8dcc1', '#bfae8c', '#a89672']} />
        <Box x={0} y={0} z={47} w={200} d={6} h={30} tone={plaster} />
        <Box x={0} y={6} z={47} w={6} d={134} h={30} tone={plaster} />
        <Box x={112} y={6} z={47} w={5} d={62} h={30} tone={plaster} />
        <Box x={6} y={76} z={47} w={44} d={5} h={30} tone={plaster} />
        <Box x={76} y={76} z={47} w={41} d={5} h={30} tone={plaster} />
        <Box x={146} y={92} z={47} w={34} d={26} h={9} tone={clay} />
        <Box x={22} y={104} z={47} w={42} d={20} h={11} tone={['#6fb7ad', '#468d84', '#3a766e']} />
      </>
    ),
  },
  {
    key: 'structure',
    stacked: 72,
    draw: (
      <>
        {grid([4, 96, 188], [4, 66, 128]).map(([x, y]) => (
          <Box key={`${x}-${y}`} x={x} y={y} z={112} w={8} d={8} h={50} tone={concrete} />
        ))}
        {[4, 66, 128].map((y) => (
          <Box key={y} x={4} y={y} z={162} w={192} d={8} h={7} tone={concrete} />
        ))}
        {[4, 96, 188].map((x) => (
          <Box key={x} x={x} y={12} z={162} w={8} d={116} h={7} tone={concrete} />
        ))}
      </>
    ),
  },
  {
    key: 'mep',
    stacked: 118,
    draw: (
      <>
        <polygon points={face([[0, 0, 204], [200, 0, 204], [200, 140, 204], [0, 140, 204]])} fill="#ffffff" fillOpacity="0.07" stroke="#9fb7b2" strokeDasharray="5 5" />
        <Box x={22} y={48} z={206} w={150} d={22} h={13} tone={['#cfdbe0', '#9fb1b8', '#87999f']} />
        <Box x={92} y={70} z={206} w={22} d={56} h={13} tone={['#cfdbe0', '#9fb1b8', '#87999f']} />
        <Box x={150} y={14} z={206} w={34} d={22} h={18} tone={['#8fd6ca', '#58a99d', '#478d83']} />
        {line([[14, 12, 207], [14, 110, 207], [78, 110, 207], [78, 130, 207]], '#3fa9e0', 5)}
        {line([[30, 12, 207], [30, 28, 207], [130, 28, 207], [130, 128, 207], [186, 128, 207]], '#f2a93b', 3.5)}
        {line([[130, 96, 207], [184, 96, 207]], '#f2a93b', 3.5)}
        {[[78, 130], [186, 128], [184, 96]].map(([x, y]) => (
          <Box key={`${x}-${y}`} x={x! - 4} y={y! - 4} z={205} w={9} d={9} h={7} tone={['#ffffff', '#d5d5d5', '#bcbcbc']} />
        ))}
      </>
    ),
  },
  {
    key: 'roof',
    stacked: 188,
    draw: (
      <>
        <Box x={0} y={0} z={288} w={200} d={140} h={9} tone={clay} />
        <Box x={0} y={0} z={297} w={200} d={6} h={13} tone={plaster} />
        <Box x={0} y={6} z={297} w={6} d={134} h={13} tone={plaster} />
        <Box x={28} y={30} z={297} w={40} d={30} h={17} tone={concrete} />
        <Box x={120} y={26} z={297} w={30} d={30} h={26} tone={['#fbfbf7', '#cfd3cf', '#b9beb9']} />
        <Box x={96} y={86} z={297} w={58} d={32} h={4} tone={['#6fb4cc', '#4a8aa0', '#3d7487']} />
        <Box x={194} y={6} z={297} w={6} d={134} h={13} tone={plaster} />
        <Box x={0} y={134} z={297} w={194} d={6} h={13} tone={plaster} />
      </>
    ),
  },
];

export function ExplodedBuilding({
  active,
  spread,
  label,
  className = 'h-auto max-h-[min(78vh,700px)] w-full',
}: {
  active: ServiceKey | null;
  spread: boolean;
  label: string;
  className?: string;
}) {
  const lit = (key: ServiceKey) => active === null || active === 'supervision' || active === key;
  /* The dimension line stands just right of the widest layer. */
  const x = OX + 222 * 0.866 * S + 14;
  const y = (z: number) => OY + (105 - z) * S;

  return (
    <svg viewBox="0 4 484 750" role="img" aria-label={label} className={`exploded mx-auto ${className}`}>
      {layers.map((layer) => (
        <g
          key={layer.key}
          data-layer={layer.key}
          data-lit={lit(layer.key)}
          style={{ transform: `translateY(${spread ? (active === layer.key ? -9 : 0) : layer.stacked * S}px)`, opacity: lit(layer.key) ? 1 : 0.24 }}
        >
          {layer.draw}
        </g>
      ))}

      <g className="measure" style={{ opacity: !spread ? 0 : active === null || active === 'supervision' ? 1 : 0.35 }}>
        <path d={`M${x} ${y(-48)}V${y(312)}`} stroke="#e0453f" strokeWidth={active === 'supervision' ? 4 : 2} />
        {[-26, 62, 137, 213, 303].map((z) => (
          <path key={z} d={`M${x - 8} ${y(z) + 6}l16 -12`} stroke="#e0453f" strokeWidth="2.5" />
        ))}
        <path d={`M${x - 10} ${y(-48)}h20M${x - 10} ${y(312)}h20`} stroke="#e0453f" strokeWidth="2" />
      </g>
    </svg>
  );
}
