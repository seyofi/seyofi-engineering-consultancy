/* One transitional villa, dressed in four regional styles. The massing never
   changes, so switching city shows exactly what the style adds. Faces to the
   right recede and sit in shade, which gives the drawing its depth. */
import type { CSSProperties, ReactNode } from 'react';
import type { RegionStyle, StyleKey } from '@/content/styles';

type Slot = { x: number; y: number; w: number; h: number };

const qatt = ['#d2432f', '#f0b429', '#2e8b57', '#2c5fa8'];
const range = (from: number, to: number, step: number) => Array.from({ length: Math.max(0, Math.floor((to - from) / step) + 1) }, (_, i) => from + i * step);

/* ------------------------------------------------------------------ volumes */

/** A box seen from the front, receding up and to the right by (dx, dy). */
function Volume({ x1, x2, top, base, dx, dy, style, roof = true }: { x1: number; x2: number; top: number; base: number; dx: number; dy: number; style: RegionStyle; roof?: boolean }) {
  const p = style.palette;
  return (
    <>
      <polygon className="v-tint" style={{ fill: p.side }} points={`${x2},${top} ${x2 + dx},${top - dy} ${x2 + dx},${base - dy} ${x2},${base}`} />
      {roof ? <polygon className="v-tint" style={{ fill: p.roof }} points={`${x1},${top} ${x2},${top} ${x2 + dx},${top - dy} ${x1 + dx},${top - dy}`} /> : null}
      <rect className="v-tint" style={{ fill: p.wall }} x={x1} y={top} width={x2 - x1} height={base - top} />
    </>
  );
}

/* ------------------------------------------------------------------ surface */

/** What the style does to a bare wall: courses, slates or friezes. */
function Surface({ style, x1, x2, top, base, rows, dx, dy }: { style: RegionStyle; x1: number; x2: number; top: number; base: number; rows: number[]; dx: number; dy: number }) {
  const p = style.palette;
  const width = x2 - x1;
  if (style.key === 'najd') {
    return (
      <g stroke={p.side} strokeOpacity="0.45" strokeWidth="1">
        {range(top + 12, base - 6, 12).map((y) => (
          <path key={y} d={`M${x1} ${y}H${x2}`} />
        ))}
      </g>
    );
  }
  if (style.key === 'abha') {
    return (
      <g>
        {rows.map((y) => (
          <g key={y}>
            <rect x={x1} y={y + 4} width={width} height="6" fill="#000" opacity="0.18" />
            <path d={`M${x1 - 3} ${y}H${x2 + 3}v3${range(x1, x2 - 8, 11).map(() => 'l-5.5 3 -5.5 -3').join('')}H${x1 - 3}Z`} fill={p.dark} />
            <path d={`M${x2} ${y}l${dx} ${-dy}v4l${-dx} ${dy}Z`} fill={p.dark} opacity="0.85" />
          </g>
        ))}
      </g>
    );
  }
  return (
    <g>
      {rows.slice(0, 2).map((y) => (
        <g key={y}>
          <rect x={x1} y={y} width={width} height="7" fill={p.trim} />
          <rect x={x1} y={y + 7} width={width} height="3" fill="#000" opacity="0.1" />
          {style.key === 'ahsa'
            ? range(x1 + 8, x2 - 8, 14).map((x) => <path key={x} d={`M${x} ${y + 1}l3 2.5 -3 2.5 -3 -2.5Z`} fill={p.accent} />)
            : null}
        </g>
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ parapet */

function Parapet({ style, x1, x2, y, dx, dy }: { style: RegionStyle; x1: number; x2: number; y: number; dx: number; dy: number }) {
  const p = style.palette;
  const width = x2 - x1;
  if (style.key === 'najd') {
    const merlon = (x: number, base: number, fill: string) => <path key={`${x}-${base}`} d={`M${x} ${base}h18v-6h-3v-6h-3v-7h-6v7h-3v6h-3Z`} fill={fill} />;
    return (
      <g>
        {[1, 2].map((i) => merlon(x2 + (dx / 3) * i - 6, y - (dy / 3) * i, p.side))}
        {range(x1, x2 - 18, 22).map((x) => merlon(x, y, p.wall))}
        <rect x={x1} y={y} width={width} height="5" fill={p.trim} />
      </g>
    );
  }
  if (style.key === 'hejaz') {
    return (
      <g>
        <rect x={x1 + 4} y={y - 18} width={width - 8} height="18" fill={p.wood} />
        <g stroke={p.trim} strokeOpacity="0.7" strokeWidth="1.5">
          {range(x1 + 9, x2 - 9, 7).map((x) => (
            <path key={x} d={`M${x} ${y - 15}v12`} />
          ))}
        </g>
        <rect x={x1} y={y - 22} width={width} height="5" fill={p.accent} />
        <path d={`M${x2} ${y - 22}l${dx} ${-dy}v5l${-dx} ${dy}Z`} fill={p.dark} />
        <rect x={x1} y={y} width={width} height="4" fill={p.trim} />
      </g>
    );
  }
  if (style.key === 'abha') {
    const pinnacle = (x: number) => <path key={x} d={`M${x} ${y - 9}h20v-6h-4v-6h-4v-6h-4v6h-4v6h-4Z`} fill={p.trim} />;
    return (
      <g>
        <rect x={x1} y={y - 10} width={width} height="14" fill={p.trim} />
        <path d={`M${x2} ${y - 10}l${dx} ${-dy}v14l${-dx} ${dy}Z`} fill="#d9d2c2" />
        {range(x1 + 6, x2 - 12, 13).map((x, i) => (
          <path key={x} d={`M${x} ${y + 1}l5 -8 5 8Z`} fill={qatt[i % 4]} />
        ))}
        {[x1, x1 + width / 2 - 10, x2 - 20].map(pinnacle)}
      </g>
    );
  }
  return (
    <g>
      {range(x1 + 2, x2 - 14, 19).map((x) => (
        <path key={x} d={`M${x} ${y}v-9q0 -9 7 -9t7 9v9Z`} fill={p.wall} />
      ))}
      <rect x={x1} y={y - 3} width={width} height="8" fill={p.trim} />
      <path d={`M${x2} ${y - 3}l${dx} ${-dy}v8l${-dx} ${dy}Z`} fill={p.side} />
    </g>
  );
}

/* ------------------------------------------------------------------ windows */

function Window({ style, x, y, w, h }: Slot & { style: RegionStyle }) {
  const p = style.palette;
  if (style.key === 'najd') {
    const vent = (cx: number, base: number) => <path key={`${cx}-${base}`} d={`M${cx - 5} ${base}h10l-5 -9Z`} fill={p.dark} />;
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill={p.trim} />
        <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill={p.dark} />
        <rect x={x + 11} y={y + 11} width={w - 22} height={h - 22} fill={p.wood} />
        <path d={`M${x + w / 2} ${y + 11}v${h - 22}`} stroke={p.dark} strokeWidth="2" />
        {[0.34, 0.66].flatMap((fx) => [0.35, 0.65].map((fy) => <rect key={`${fx}-${fy}`} x={x + w * fx - 3} y={y + h * fy - 3} width="6" height="6" fill={fy < 0.5 ? p.accent : '#d9a13b'} />))}
        {[-14, 0, 14].map((offset) => vent(x + w / 2 + offset, y - 6))}
        {[-7, 7].map((offset) => vent(x + w / 2 + offset, y - 17))}
      </g>
    );
  }
  if (style.key === 'hejaz') {
    const bay = { x: x - 7, y: y - 8, w: w + 14, h: h + 14 };
    const panel = (bay.w - 10) / 3;
    return (
      <g>
        <rect x={bay.x + 6} y={bay.y + bay.h + 6} width={bay.w + 8} height="12" fill="#000" opacity="0.14" />
        <path d={`M${bay.x + bay.w} ${bay.y}l14 -9v${bay.h}l-14 9Z`} fill={p.dark} />
        <rect x={bay.x} y={bay.y} width={bay.w} height={bay.h} fill={p.wood} />
        <path d={`M${bay.x - 6} ${bay.y}h${bay.w + 12}l14 -9h${-(bay.w + 12)}Z`} fill={p.accent} />
        <rect x={bay.x - 6} y={bay.y} width={bay.w + 12} height="5" fill={p.accent} />
        {[0, 1, 2].map((i) => {
          const left = bay.x + 4 + i * (panel + 1);
          return (
            <g key={i}>
              <path d={`M${left + 1} ${bay.y + 26}v-9q${(panel - 2) / 2} -11 ${panel - 2} 0v9Z`} fill={p.dark} />
              <g stroke={p.trim} strokeOpacity="0.65" strokeWidth="1.2">
                {range(bay.y + 33, bay.y + bay.h - 8, 6).map((line) => (
                  <path key={line} d={`M${left + 1} ${line}h${panel - 2}`} />
                ))}
              </g>
            </g>
          );
        })}
        {[bay.x + 4, bay.x + bay.w - 12].map((bx) => (
          <path key={bx} d={`M${bx} ${bay.y + bay.h}h8l-8 11Z`} fill={p.accent} />
        ))}
      </g>
    );
  }
  if (style.key === 'abha') {
    return (
      <g>
        <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} fill={p.trim} />
        {range(x - 6, x + w - 2, 9).map((bx, i) => (
          <g key={bx}>
            <rect x={bx} y={y - 6} width="6" height="4" fill={qatt[i % 4]} />
            <path d={`M${bx} ${y + h + 6}l3 -5 3 5Z`} fill={qatt[(i + 2) % 4]} />
          </g>
        ))}
        <rect x={x} y={y} width={w} height={h} fill={p.dark} />
        <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} stroke={p.wood} strokeWidth="4" />
      </g>
    );
  }
  const spring = y + h * 0.4;
  return (
    <g>
      <rect x={x - 7} y={y - 11} width={w + 14} height={h + 18} fill={p.trim} />
      <path d={`M${x} ${y + h}V${spring}Q${x} ${y + 8} ${x + w / 2} ${y - 3}Q${x + w} ${y + 8} ${x + w} ${spring}V${y + h}Z`} fill={p.dark} />
      <rect x={x + 7} y={spring + 2} width={w - 14} height={y + h - spring - 6} fill={p.wood} />
      <path d={`M${x + w / 2} ${spring + 2}v${y + h - spring - 6}`} stroke={p.dark} strokeWidth="2" />
      {[x + 2, x + w - 2].map((cx) => (
        <path key={cx} d={`M${cx} ${y - 7}l4 4 -4 4 -4 -4Z`} fill={p.accent} />
      ))}
      <rect x={x - 10} y={y + h + 7} width={w + 20} height="5" fill={p.side} />
    </g>
  );
}

/** The wide ground-floor glazing: the contemporary part every style keeps. */
function Glazing({ style, x, y, w, h }: Slot & { style: RegionStyle }) {
  const p = style.palette;
  return (
    <g>
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 6} fill={style.key === 'hejaz' ? p.wood : p.trim} />
      <rect x={x} y={y} width={w} height={h} fill="url(#villa-glass)" />
      <path d={`M${x + w / 3} ${y}v${h}M${x + (w / 3) * 2} ${y}v${h}`} stroke={p.dark} strokeWidth="2.5" />
      <path d={`M${x + 6} ${y + h - 8}L${x + w * 0.55} ${y + 6}`} stroke="#fff" strokeOpacity="0.35" strokeWidth="7" />
      {style.key === 'najd' ? range(x + 4, x + w - 6, 12).map((vx) => <path key={vx} d={`M${vx - 4} ${y - 10}h8l-4 -7Z`} fill={p.dark} />) : null}
      {style.key === 'abha'
        ? range(x - 4, x + w - 4, 10).map((vx, i) => <path key={vx} d={`M${vx} ${y - 8}l5 -9 5 9Z`} fill={qatt[i % 4]} />)
        : null}
      {style.key === 'hejaz' ? (
        <g stroke={p.wood} strokeWidth="2">
          {range(x + 4, x + w / 3 - 3, 6).map((line) => (
            <path key={line} d={`M${line} ${y}v${h}`} />
          ))}
        </g>
      ) : null}
      {style.key === 'ahsa' ? (
        <path
          d={[0, 1, 2].map((i) => `M${x + (w / 3) * i} ${y}h${w / 3}v22q0 -16 ${-w / 6} -19q${-w / 6} 3 ${-w / 6} 19Z`).join('')}
          fill={p.trim}
        />
      ) : null}
    </g>
  );
}

function Door({ style, x, y, w, h }: Slot & { style: RegionStyle }) {
  const p = style.palette;
  const mid = x + w / 2;
  if (style.key === 'najd') {
    return (
      <g>
        <rect x={x - 8} y={y - 8} width={w + 16} height={h + 8} fill={p.trim} />
        <rect x={x} y={y} width={w} height={h} fill={p.wood} />
        <path d={`M${mid} ${y}v${h}`} stroke={p.dark} strokeWidth="2" />
        {range(y + 14, y + h - 12, 22).flatMap((cy, row) =>
          [x + w * 0.25, x + w * 0.75].map((cx) => (
            <g key={`${cx}-${cy}`}>
              <path d={`M${cx} ${cy - 8}l8 8 -8 8 -8 -8Z`} fill={row % 2 ? '#d9a13b' : p.accent} />
              <circle cx={cx} cy={cy} r="2.5" fill={p.trim} />
            </g>
          )),
        )}
        {[-16, 0, 16].map((offset) => (
          <path key={offset} d={`M${mid + offset - 6} ${y - 14}h12l-6 -10Z`} fill={p.dark} />
        ))}
      </g>
    );
  }
  if (style.key === 'abha') {
    return (
      <g>
        {['#2c5fa8', '#f0b429', '#2e8b57', '#d2432f', p.trim].map((fill, i) => {
          const inset = 16 - i * 3.5;
          return <rect key={fill} x={x - inset} y={y - inset} width={w + inset * 2} height={h + inset} fill={fill} />;
        })}
        <rect x={x} y={y} width={w} height={h} fill={p.wood} />
        <path d={`M${mid} ${y}v${h}`} stroke={p.dark} strokeWidth="2" />
        {range(y + 12, y + h - 14, 20).map((cy) => (
          <path key={cy} d={`M${x + 6} ${cy}l8 6 -8 6M${x + w - 6} ${cy}l-8 6 8 6`} fill="none" stroke="#f0b429" strokeWidth="2" />
        ))}
      </g>
    );
  }
  const arch = (spread: number, lift: number) =>
    `M${x - spread} ${y + h}V${y + 26}Q${x - spread} ${y - lift} ${mid} ${y - lift - 12}Q${x + w + spread} ${y - lift} ${x + w + spread} ${y + 26}V${y + h}Z`;
  return (
    <g>
      <path d={arch(10, 0)} fill={style.key === 'hejaz' ? p.accent : p.trim} />
      <path d={arch(0, -8)} fill={p.wood} />
      <path d={`M${mid} ${y + 4}v${h - 4}M${x} ${y + 30}h${w}`} stroke={p.dark} strokeWidth="2" />
      {style.key === 'hejaz' ? (
        <g stroke={p.trim} strokeOpacity="0.7" strokeWidth="1.4" fill="none">
          {[0.25, 0.75].map((fx) => (
            <path key={fx} d={`M${x + w * fx - 9} ${y + 40}h18v22h-18zM${x + w * fx - 9} ${y + 68}h18v20h-18z`} />
          ))}
          <path d={`M${mid} ${y + 28}l-18 -12M${mid} ${y + 28}v-22M${mid} ${y + 28}l18 -12`} />
        </g>
      ) : (
        range(y + 42, y + h - 8, 14).flatMap((cy) => [x + 8, mid - 8, mid + 8, x + w - 8].map((cx) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.2" fill="#d9a13b" />))
      )}
    </g>
  );
}

/* ------------------------------------------------------------------- scenery */

function Palm({ x, base, height }: { x: number; base: number; height: number }) {
  const top = base - height;
  const fronds = [
    [-62, 22],
    [-48, -20],
    [-14, -40],
    [30, -34],
    [58, -6],
    [48, 30],
    [-34, 40],
  ] as const;
  return (
    <g>
      <path d={`M${x - 7} ${base}Q${x - 1} ${base - height / 2} ${x - 3} ${top}h8Q${x + 9} ${base - height / 2} ${x + 7} ${base}Z`} fill="#7c5233" />
      {range(top + 14, base - 14, 14).map((y) => (
        <path key={y} d={`M${x - 4} ${y}l5 4 5 -4`} fill="none" stroke="#5d3c24" strokeWidth="1.5" />
      ))}
      {fronds.map(([fx, fy], i) => (
        <path key={`${fx}`} d={`M${x + 1} ${top}q${fx * 0.55} ${fy * 0.5 - 26} ${fx} ${fy}q${-fx * 0.35} ${-fy * 0.15 - 14} ${-fx} ${-fy}Z`} fill={i % 2 ? '#2f6b47' : '#3f8a5a'} />
      ))}
      <circle cx={x - 4} cy={top + 7} r="4.5" fill="#c2792b" />
      <circle cx={x + 6} cy={top + 8} r="4.5" fill="#a9621f" />
    </g>
  );
}

function Person({ x, base }: { x: number; base: number }) {
  return (
    <g>
      <ellipse cx={x + 12} cy={base} rx="18" ry="4" fill="#000" opacity="0.18" />
      <path d={`M${x - 9} ${base}l3 -34q6 -7 12 0l3 34Z`} fill="#fbfbf7" />
      <circle cx={x} cy={base - 42} r="6.5" fill="#b9805a" />
      <path d={`M${x - 8} ${base - 33}q-1 -17 8 -17t8 17l-4 -3q-1 -8 -4 -8t-4 8Z`} fill="#c4302b" />
    </g>
  );
}

/* ------------------------------------------------------------------ backdrop */

/** The land behind the house: dunes, sea, mountains or a palm grove. */
function Backdrop({ style }: { style: StyleKey }) {
  if (style === 'najd') {
    return (
      <g>
        <path d="M28 470Q120 352 238 386Q330 412 420 352Q540 276 640 372Q684 414 708 470Z" fill="#c4885a" opacity="0.55" />
        <path d="M28 474Q150 414 262 444Q392 478 520 412Q620 372 708 474Z" fill="#e0ab70" opacity="0.75" />
      </g>
    );
  }
  if (style === 'hejaz') {
    return (
      <g>
        <rect x="28" y="386" width="680" height="88" fill="url(#villa-sea)" />
        <g stroke="#e8f6f5" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round">
          {range(404, 456, 17).flatMap((y, row) => range(70 + row * 23, 650, 92).map((x) => <path key={`${x}-${y}`} d={`M${x} ${y}q9 -5 18 0t18 0`} fill="none" />))}
        </g>
        <path d="M52 392h74q-8 17 -26 17h-26q-18 0 -22 -17ZM86 388V318q34 26 36 62Z" fill="#f7f2e6" opacity="0.9" />
      </g>
    );
  }
  if (style === 'abha') {
    return (
      <g>
        <path d="M28 470L128 268L196 346L318 168L414 300L496 214L598 358L638 316L708 470Z" fill="#25575c" opacity="0.8" />
        <path d="M28 474L104 376L172 414L262 318L352 428L468 340L556 432L628 388L708 474Z" fill="#3b7570" />
        <g fill="#eaf4f2" opacity="0.5">
          <ellipse cx="210" cy="232" rx="66" ry="11" />
          <ellipse cx="560" cy="262" rx="82" ry="13" />
        </g>
      </g>
    );
  }
  return (
    <g>
      <path d="M28 474Q200 428 360 452T708 450V474Z" fill="#7f9a63" opacity="0.7" />
      {[
        [66, 150],
        [128, 196],
        [196, 128],
        [556, 218],
        [622, 168],
        [684, 112],
      ].map(([x, height], i) => (
        <g key={x} opacity={i % 2 ? 0.62 : 0.45}>
          <Palm x={x!} base={470} height={height!} />
        </g>
      ))}
    </g>
  );
}

/* --------------------------------------------------------------------- villa */

const rise = (delay: number): CSSProperties => ({ animationDelay: `${delay}s` });

export function Villa({ style, switched, label }: { style: RegionStyle; switched: boolean; label: string }) {
  const key: StyleKey = style.key;
  /* The first view builds the house; later choices only change its dress. */
  const dress = (part: string, delay: number, children: ReactNode) => (
    <g key={`${part}-${key}`} className={switched ? 'v-swap' : 'v-rise'} style={switched ? undefined : rise(delay)}>
      {children}
    </g>
  );

  return (
    <svg viewBox="28 58 680 482" role="img" aria-label={label} className="villa h-auto w-full" data-style={key}>
      <defs>
        <linearGradient id="villa-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a9d3df" />
          <stop offset="0.55" stopColor="#4d8397" />
          <stop offset="1" stopColor="#1f4a5c" />
        </linearGradient>
        <linearGradient id="villa-sea" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2c9a9a" stopOpacity="0" />
          <stop offset="0.18" stopColor="#2c9a9a" />
          <stop offset="0.82" stopColor="#2c9a9a" />
          <stop offset="1" stopColor="#2c9a9a" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="112" cy="124" r="46" fill="#ffd991" opacity="0.18" />
      <circle cx="112" cy="124" r="29" fill="#ffdc97" />
      {dress('land', 0, <Backdrop style={key} />)}
      <path d="M40 524H610L694 470H124Z" fill="#e9d3a8" />
      <path d="M40 524H610v12H40Z" fill="#c9ad7c" />
      <path d="M610 524l84 -54v12l-84 54Z" fill="#ad9264" />
      <path className="v-rise" style={rise(1)} d="M130 500H580L660 514L708 480L634 468Z" fill="#5b3b1c" opacity="0.2" />

      <g className="v-rise" style={rise(0.1)}>
        <Volume x1={130} x2={470} top={380} base={500} dx={54} dy={34} style={style} roof={false} />
      </g>
      <g className="v-rise" style={rise(0.32)}>
        <Volume x1={130} x2={470} top={262} base={380} dx={54} dy={34} style={style} />
      </g>
      <g className="v-rise" style={rise(0.54)}>
        <Volume x1={176} x2={346} top={166} base={246} dx={27} dy={17} style={style} />
      </g>

      {dress(
        'house',
        0.95,
        <>
          <Surface style={style} x1={176} x2={346} top={166} base={246} rows={[176, 238]} dx={27} dy={17} />
          <Window style={style} x={206} y={192} w={110} h={38} />
          <Parapet style={style} x1={176} x2={346} y={166} dx={27} dy={17} />
          <Surface style={style} x1={130} x2={470} top={262} base={500} rows={[372, 276, 388, 482]} dx={54} dy={34} />
          {[158, 260, 362].map((x) => (
            <Window key={x} style={style} x={x} y={300} w={52} h={58} />
          ))}
          {[158, 260].map((x) => (
            <Window key={x} style={style} x={x} y={416} w={52} h={56} />
          ))}
          <Glazing style={style} x={352} y={414} w={80} h={86} />
          <Parapet style={style} x1={130} x2={470} y={262} dx={54} dy={34} />
        </>,
      )}

      <g className="v-rise" style={rise(0.76)}>
        <rect x="438" y="310" width="12" height="190" fill="#000" opacity="0.14" />
        <Volume x1={448} x2={580} top={306} base={506} dx={54} dy={34} style={style} />
      </g>

      {dress(
        'entrance',
        1.05,
        <>
          <Surface style={style} x1={448} x2={580} top={306} base={506} rows={[318, 398]} dx={54} dy={34} />
          <Window style={style} x={488} y={336} w={52} h={50} />
          <Door style={style} x={486} y={424} w={56} h={82} />
          <Parapet style={style} x1={448} x2={580} y={306} dx={54} dy={34} />
        </>,
      )}

      <g className="v-rise" style={rise(1.2)}>
        <Palm x={82} base={512} height={232} />
        <Palm x={664} base={500} height={118} />
        <Person x={420} base={514} />
      </g>
    </svg>
  );
}
