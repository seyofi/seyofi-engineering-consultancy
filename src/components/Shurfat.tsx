/* The stepped parapet of Najdi houses, used as the edge between two bands. */
export function Shurfat({ id, fill }: { id: string; fill: string }) {
  return (
    <svg aria-hidden="true" className="block h-4 w-full">
      <defs>
        <pattern id={id} width="28" height="16" patternUnits="userSpaceOnUse">
          <path d="M0 16v-4h4v-4h4v-4h4V0h4v4h4v4h4v4h4v4Z" fill={fill} />
        </pattern>
      </defs>
      <rect width="100%" height="16" fill={`url(#${id})`} />
    </svg>
  );
}
