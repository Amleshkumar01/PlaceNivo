/** PlaceNivo mark: indigo rounded square, white "P" and a teal arrow pointing up (next level). */
export function LogoMark({ size = 34, idSuffix = "" }: { size?: number; idSuffix?: string }) {
  const g = `pn-bg${idSuffix}`;
  const t = `pn-arrow${idSuffix}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6d6af6" />
          <stop offset="1" stopColor="#5850ec" />
        </linearGradient>
        <linearGradient id={t} x1="16" y1="18" x2="25" y2="8" gradientUnits="userSpaceOnUse">
          <stop stopColor="#14b8a6" />
          <stop offset="1" stopColor="#2dd4bf" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill={`url(#${g})`} />
      <path d="M10.5 24V8.5h6.5a5.75 5.75 0 0 1 0 11.5h-3" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.2 16.8 23.6 9.4" stroke="#6260f2" strokeWidth="5.4" strokeLinecap="round" />
      <path d="M16.2 16.8 23.6 9.4M18.8 8.9h5.3v5.3" fill="none" stroke={`url(#${t})`} strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark idSuffix={light ? "-light" : ""} />
      <span className={`text-lg font-bold tracking-tight ${light ? "text-white" : "text-brand-900"}`}>
        Place<span className={light ? "text-brand-300" : "text-brand-600"}>Nivo</span>
      </span>
    </span>
  );
}
