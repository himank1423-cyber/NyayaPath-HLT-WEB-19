import { Scale } from 'lucide-react';

export function NyayaPathLogo({ variant = 'dark', name = 'NyayaPath', sub = '' }) {
  const isLight = variant === 'light';

  return (
    <span className="group inline-flex items-center gap-2.5 shrink-0">
      <span
        className={`inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 ${
          isLight
            ? 'bg-white/15 text-white ring-1 ring-white/25'
            : 'bg-[var(--np-primary-soft)] text-[var(--np-primary)] ring-1 ring-[var(--np-primary)]/15'
        }`}
      >
        <Scale className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
      </span>

      <span className="flex flex-col leading-tight">
        <span
          className={`text-[1.2rem] sm:text-[1.3rem] font-extrabold tracking-tight transition-colors ${
            isLight ? 'text-white' : 'text-[var(--np-primary-deep)]'
          }`}
        >
          {name}
        </span>
        {sub && (
          <span
            className={`text-[0.65rem] font-medium tracking-wide hidden sm:block ${
              isLight ? 'text-white/75' : 'text-[var(--np-muted)]'
            }`}
          >
            {sub}
          </span>
        )}
      </span>
    </span>
  );
}
