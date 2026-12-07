/* Drawing-office symbols stand in for portraits of people who do not exist. */
import type { RoleKey } from '@/content/company';

const symbols: Record<RoleKey, string> = {
  // set square and scale
  lead: 'M14 66V14l52 52Z M26 54V42l12 12Z',
  // a frame with its braces
  structural: 'M16 66V14h48v52 M16 40h48 M16 14l48 26 M64 14 16 40 M16 40l48 26 M64 40 16 66',
  // duct, bend and valve
  mep: 'M10 22h40v40 M10 34h28v28 M58 36l12 12 M70 36 58 48 M58 36v12 M70 36v12',
  // a survey level on its tripod
  site: 'M22 22h36v14H22Z M58 29h10 M40 36v8 M40 44 22 68 M40 44l18 24 M40 44v24',
};

export function RoleSymbol({ role }: { role: RoleKey }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" className="size-20 fill-none stroke-pine" strokeWidth="2.5">
      <path d={symbols[role]} />
    </svg>
  );
}
