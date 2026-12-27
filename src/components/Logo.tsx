/** Brand mark: "N" whose diagonal is a needle, with the thread stitching an "S". Same artwork as /favicon.svg. */
export function LogoMark({ className = 'size-11', square = false }: { className?: string; square?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx={square ? 0 : 16} fill="var(--color-forest, #0f3b2e)" />
      <rect x="13" y="19" width="5.5" height="28" rx="1.2" fill="#faf5ea" />
      <rect x="30" y="19" width="5.5" height="28" rx="1.2" fill="#faf5ea" />
      <path d="M14.2 15.6 L17.6 14.2 L34.6 52 Z" fill="#e3a477" />
      <circle cx="15.9" cy="14.9" r="1.85" fill="#e3a477" />
      <ellipse cx="16.6" cy="16.9" rx="0.55" ry="1.3" transform="rotate(-24 16.6 16.9)" fill="#0f3b2e" />
      <path
        d="M15.9 14.9 C 25 3, 55 3, 53.5 15.5 C 52.5 20, 41.5 17.5, 41.5 24.5 C 41.5 31, 51.5 30, 51.5 38.5 C 51.5 46.5, 41.5 47.5, 40 42"
        fill="none"
        stroke="#e3a477"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="3.4 2.5"
      />
    </svg>
  );
}

export default function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="size-10 shrink-0 sm:size-11" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.35rem] font-semibold tracking-tight sm:text-2xl ${light ? 'text-ivory' : 'text-forest'}`}>
          New Sag
        </span>
        <span className={`mt-1 text-[0.6rem] font-bold tracking-[0.28em] uppercase ${light ? 'text-copper-bright' : 'text-copper-deep'}`}>
          Door Step Tailor
        </span>
      </span>
    </span>
  );
}
