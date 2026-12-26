import { ClipboardCheck, Building2, FolderOpen, Landmark, Check } from 'lucide-react';

const STEPS = [
  { route: 'eligibility', en: 'Eligibility Check', hi: 'पात्रता जांच', icon: ClipboardCheck },
  { route: 'districts', en: 'District Office', hi: 'जिला कार्यालय', icon: Building2 },
  { route: 'documents', en: 'Documents', hi: 'दस्तावेज़', icon: FolderOpen },
  { route: 'official-help', en: 'Official Help', hi: 'आधिकारिक सहायता', icon: Landmark },
];

export function JourneyBar({ currentRoute, lang, onNavigate }) {
  const activeIdx = STEPS.findIndex((s) => s.route === currentRoute);

  return (
    <div className="bg-white border-b border-[#DDD7CB] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol
          aria-label={lang === 'hi' ? 'मार्गदर्शन चरण' : 'Legal aid navigation steps'}
          className="flex flex-wrap items-center gap-2 sm:gap-3"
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
                  className={`inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#173B66] text-white'
                      : isDone
                        ? 'bg-[#EBF4F3] text-[#1F6562] hover:bg-[#DCECEB]'
                        : 'bg-[#F7F5F0] text-[#4A5968] hover:text-[#173B66] hover:bg-[#ECE8DF]'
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
                  <span className="hidden md:inline text-[#B5AEA0]" aria-hidden="true">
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
