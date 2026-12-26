import {
  ClipboardCheck,
  Building2,
  FolderOpen,
  Landmark,
  ArrowRight,
} from 'lucide-react';

const ICON_MAP = {
  eligibility: ClipboardCheck,
  districts: Building2,
  documents: FolderOpen,
  'official-help': Landmark,
};

const ACCENT_STYLES = {
  navy: {
    bar: 'bg-[#173B66]',
    iconWrap: 'bg-[#EBF0F6] text-[#173B66]',
    step: 'text-[#173B66]',
    cta: 'text-[#173B66]',
    hoverBorder: 'hover:border-[#173B66]/55',
  },
  teal: {
    bar: 'bg-[#287C78]',
    iconWrap: 'bg-[#EBF4F3] text-[#1F6562]',
    step: 'text-[#1F6562]',
    cta: 'text-[#1F6562]',
    hoverBorder: 'hover:border-[#287C78]/60',
  },
  saffron: {
    bar: 'bg-[#D99A32]',
    iconWrap: 'bg-[#FBF4E7] text-[#8F5F10]',
    step: 'text-[#8F5F10]',
    cta: 'text-[#8F5F10]',
    hoverBorder: 'hover:border-[#D99A32]/75',
  },
  'gov-blue': {
    bar: 'bg-[#174B7A]',
    iconWrap: 'bg-[#EAF1F8] text-[#174B7A]',
    step: 'text-[#174B7A]',
    cta: 'text-[#174B7A]',
    hoverBorder: 'hover:border-[#174B7A]/60',
  },
};

export function ServicesSection({ t, onSelectPathway }) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#F7F5F0] py-16 sm:py-20 lg:py-24 border-b border-[#E3DDD1]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-12 lg:mb-14">
          <div className="flex items-center gap-3 mb-3.5">
            <span
              className="w-7 h-[3px] bg-[#D99A32] shrink-0"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#173B66]">
              {t.services.eyebrow}
            </p>
          </div>
          <h2
            id="services-heading"
            className="text-[1.75rem] sm:text-[2.125rem] font-bold text-[#173B66] leading-[1.22] tracking-[-0.01em]"
          >
            {t.services.heading}
          </h2>
          <p className="mt-3.5 text-base sm:text-[1.0625rem] text-[#4A5968] leading-[1.65]">
            {t.services.subheading}
          </p>
        </div>

        {/* Four distinct architectural pathway tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {t.services.items.map((item) => {
            const Icon = ICON_MAP[item.id] ?? ClipboardCheck;
            const style = ACCENT_STYLES[item.accent] ?? ACCENT_STYLES.navy;

            return (
              <div
                key={item.id}
                id={item.id === 'districts' ? 'district-offices' : undefined}
                className="flex"
              >
                <button
                  type="button"
                  onClick={() => onSelectPathway(item.id)}
                  className={`group relative flex flex-col justify-between text-left w-full bg-white border border-[#DDD7CB] ${style.hoverBorder} rounded-md overflow-hidden transition-colors cursor-pointer`}
                >
                  {/* Distinct palette top bar */}
                  <span
                    className={`block h-1.5 w-full ${style.bar}`}
                    aria-hidden="true"
                  />

                  <div className="p-6 sm:p-8 flex flex-col flex-1 w-full">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-md shrink-0 ${style.iconWrap}`}
                      >
                        <Icon className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <span
                        className={`text-xs font-bold tracking-[0.08em] tabular-nums ${style.step} opacity-80`}
                        aria-hidden="true"
                      >
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[1.25rem] sm:text-[1.3125rem] font-bold text-[#173B66] leading-[1.3]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 mb-6 text-[0.96875rem] text-[#4A5968] leading-[1.65] max-w-[46ch] flex-1">
                      {item.description}
                    </p>

                    <span
                      className={`mt-auto pt-4 border-t border-[#EEEAE2] w-full inline-flex items-center gap-2 text-[0.9375rem] font-semibold ${style.cta}`}
                    >
                      <span>{t.services.viewPathway}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
