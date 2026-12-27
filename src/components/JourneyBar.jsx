import { ClipboardCheck, Building2, FolderOpen, Landmark, Check } from 'lucide-react';

const STEPS = [
  { route: 'eligibility', en: 'Can I Get Free Help?', hi: 'मुफ़्त मदद जांचें', icon: ClipboardCheck },
  { route: 'districts', en: 'Find Office', hi: 'दफ़्तर खोजें', icon: Building2 },
  { route: 'documents', en: 'Papers Needed', hi: 'ज़रूरी कागज़', icon: FolderOpen },
  { route: 'official-help', en: 'Official Help', hi: 'सरकारी मदद', icon: Landmark },
];

export function JourneyBar({ currentRoute, lang, onNavigate }) {
  const activeIdx = STEPS.findIndex((s) => s.route === currentRoute);

  return (
    <div className="bg-white border-b border-[var(--np-border)] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol
          aria-label={lang === 'hi' ? 'मार्गदर्शन चरण' : 'Legal aid navigation steps'}
          className="flex flex-wrap items-center gap-2 sm:gap-2.5"
        >
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = step.route === currentRoute;
            const isDone = activeIdx > idx;

            return (
              <li key={step.route} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate(step.route)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--np-primary)] text-white shadow-sm'
                      : isDone
                        ? 'bg-[var(--np-teal-soft)] text-[var(--np-teal)] hover:brightness-95'
                        : 'bg-[var(--np-bg-soft)] text-[var(--np-muted)] hover:text-[var(--np-primary)]'
                  }`}
                >
                  {isDone ? (
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span className="tabular-nums opacity-80">{idx + 1}.</span>
                  <span>{lang === 'hi' ? step.hi : step.en}</span>
                </button>
                {idx < STEPS.length - 1 && (
                  <span className="hidden md:inline text-[var(--np-muted)]/50" aria-hidden="true">
                    →
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
