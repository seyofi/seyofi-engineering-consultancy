/* Simplified floor plans: thick strokes are walls, thin ones are fittings. */
import { cityTile, type PlanKey, type Project } from '@/content/projects';

const plans: Record<PlanKey, { walls: string; fittings: string }> = {
  villa: {
    walls: 'M10 10h220v150H10Z M90 55h60v60H90Z M10 70h50 M60 10v36 M60 62v8 M150 10v45 M190 55h40 M150 55h24 M10 115h36 M62 115h28 M150 115v45 M90 115v18 M90 149v11',
    fittings: 'M60 46a16 16 0 0 1 16 16H60 M174 55a16 16 0 0 1 16 16V55 M46 115a16 16 0 0 1 16-16v16 M90 55l60 60 M150 55l-60 60',
  },
  office: {
    walls: 'M10 10h220v150H10Z M10 66h66 M92 66h56 M164 66h66 M10 104h46 M72 104h96 M184 104h46 M62 10v56 M120 10v56 M178 10v56 M120 104v56',
    fittings: 'M76 66a16 16 0 0 1 16 16V66 M148 66a16 16 0 0 1 16 16V66 M56 104a16 16 0 0 1 16-16v16 M168 104a16 16 0 0 1 16-16v16 M22 24h28v14H22Z M80 24h28v14H80Z M138 24h28v14h-28Z M196 24h22v14h-22Z',
  },
  store: {
    walls: 'M10 10h220v150H10Z M170 10v70 M170 104v56 M170 82h60',
    fittings: 'M24 28h128v16H24Z M24 62h128v16H24Z M24 96h128v16H24Z M24 130h128v16H24Z M56 28v16 M88 28v16 M120 28v16 M56 62v16 M88 62v16 M120 62v16 M56 96v16 M88 96v16 M120 96v16 M56 130v16 M88 130v16 M120 130v16 M170 104a24 24 0 0 0-24 24h24',
  },
  extension: {
    walls: 'M24 24h132v122H24Z M24 86h56 M96 86h60 M88 24v44 M88 104v42',
    fittings: 'M10 10h220v150H10Z M172 36h42v98h-42Z M172 50h42 M172 64h42 M172 78h42 M172 92h42 M172 106h42 M172 120h42 M80 86a16 16 0 0 1 16-16v16 M88 68a18 18 0 0 1-18 18 M156 40a16 16 0 0 0 16 16h-16',
  },
  shops: {
    walls: 'M10 10h220v104H10Z M54 10v104 M98 10v104 M142 10v104 M186 10v104 M10 44h44 M54 44h44 M98 44h44 M142 44h44 M186 44h44',
    fittings: 'M22 114a18 18 0 0 1 18-18v18 M66 114a18 18 0 0 1 18-18v18 M110 114a18 18 0 0 1 18-18v18 M154 114a18 18 0 0 1 18-18v18 M198 114a18 18 0 0 1 18-18v18 M10 128h220 M32 136v24 M66 136v24 M100 136v24 M134 136v24 M168 136v24 M202 136v24',
  },
  duplex: {
    walls: 'M10 10h220v150H10Z M117 10v150 M123 10v150 M10 86h40 M68 86h49 M123 86h49 M190 86h40 M66 10v48 M174 10v48',
    fittings: 'M92 96h25v50H92Z M92 106h25 M92 116h25 M92 126h25 M92 136h25 M123 96h25v50h-25Z M123 106h25 M123 116h25 M123 126h25 M123 136h25 M50 86a18 18 0 0 1 18-18v18 M172 68a18 18 0 0 1 18 18h-18 M30 160a18 18 0 0 1 18-18v18 M192 142a18 18 0 0 1 18 18h-18',
  },
};

export function PlanDrawing({ project, label }: { project: Project; label: string }) {
  return (
    <div className="plan-tile" style={{ backgroundColor: cityTile[project.city] }}>
      <svg viewBox="0 0 240 170" role="img" aria-label={label} className="h-auto w-full fill-none stroke-surface p-6">
        <path d={plans[project.plan].walls} strokeWidth="4" />
        <path d={plans[project.plan].fittings} strokeWidth="1.2" />
      </svg>
    </div>
  );
}
