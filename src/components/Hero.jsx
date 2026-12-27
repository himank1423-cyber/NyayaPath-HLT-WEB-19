import {
  ArrowRight,
  Scale,
  MapPin,
  FileText,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import heroCitizen from '../assets/hero-citizen.jpg';

const CARD_META = [
  {
    id: 'eligibility',
    icon: Scale,
    bgVar: 'var(--np-card-icon-1-bg)',
    colorVar: 'var(--np-card-icon-1)',
  },
  {
    id: 'districts',
    icon: MapPin,
    bgVar: 'var(--np-card-icon-2-bg)',
    colorVar: 'var(--np-card-icon-2)',
  },
  {
    id: 'documents',
    icon: FileText,
    bgVar: 'var(--np-card-icon-3-bg)',
    colorVar: 'var(--np-card-icon-3)',
  },
  {
    id: 'official-help',
    icon: Phone,
    bgVar: 'var(--np-card-icon-4-bg)',
    colorVar: 'var(--np-card-icon-4)',
  },
];

export function Hero({ t, onExplore, onSelectAction }) {
  const actions = t.quickActions ?? [];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-[var(--np-bg)]"
    >
      {/* Main airy hero canvas */}
      <div className="relative hero-canvas overflow-hidden">
        {/* Soft ambient animated pastel shapes */}
        <div
          aria-hidden="true"
          className="blob-drift-1 pointer-events-none absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full opacity-35 blur-3xl"
          style={{ backgroundColor: 'var(--np-blob-1)' }}
        />
        <div
          aria-hidden="true"
          className="blob-drift-2 pointer-events-none absolute -bottom-20 right-[18%] w-[360px] h-[360px] rounded-full opacity-40 blur-3xl"
          style={{ backgroundColor: 'var(--np-blob-2)' }}
        />

        {/* Soft decorative curved ribbon on right edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-36 sm:h-48 opacity-40"
        >
          <path
            d="M0,310 C280,220 560,390 880,280 C1120,200 1310,130 1440,170 L1440,420 L0,420 Z"
            fill="var(--np-blob-2)"
            opacity="0.35"
          />
          <path
            d="M0,350 C340,290 680,410 1040,320 C1220,275 1350,245 1440,260 L1440,420 L0,420 Z"
            fill="var(--np-blob-1)"
            opacity="0.28"
          />
        </svg>

        {/* Hero portrait seamlessly blended on desktop */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none hero-portrait-anim">
          <img
            src={heroCitizen}
            alt={t.hero.imageAlt}
            className="w-full h-full object-cover object-[78%_20%] hero-portrait-fade hero-photo-tint"
          />
          {/* Subtle bottom fade so floating action cards pop clearly */}
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--np-bg)] via-[var(--np-bg)]/35 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero foreground content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-20 sm:pb-24 lg:pb-32">
          <div className="max-w-[34rem]">
            {/* Friendly calm eyebrow pill */}
            <div className="hero-anim hero-anim-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-[var(--np-border)] shadow-xs mb-5">
              <span
                className="w-2 h-2 rounded-full bg-[var(--np-accent)] animate-pulse"
                aria-hidden="true"
              />
              <p className="text-xs font-semibold tracking-wide text-[var(--np-primary-deep)]">
                {t.hero.eyebrow}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="hero-anim hero-anim-2 text-[2.25rem] sm:text-[3rem] lg:text-[3.45rem] font-extrabold text-[var(--np-ink)] leading-[1.12] tracking-[-0.025em]"
            >
              {t.hero.headlineLine1 ? (
                <>
                  <span className="block">{t.hero.headlineLine1}</span>
                  <span className="block mt-1 text-[var(--np-primary)]">
                    {t.hero.headlineLine2}
                  </span>
                </>
              ) : (
                t.hero.headline
              )}
            </h1>

            <p className="hero-anim hero-anim-3 mt-5 text-[1.0625rem] sm:text-[1.15rem] text-[var(--np-muted)] leading-[1.6] max-w-[28rem]">
              {t.hero.supporting}
            </p>

            {/* Primary rounded pill CTA matching reference design */}
            <div className="hero-anim hero-anim-4 mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplore}
                className="btn-shine group inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3 rounded-full bg-[var(--np-primary)] hover:bg-[var(--np-primary-hover)] text-white font-semibold text-[0.98rem] shadow-[0_10px_24px_-10px_var(--np-primary)] cursor-pointer"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <p className="inline-flex items-center gap-1.5 text-xs sm:text-[0.8125rem] font-medium text-[var(--np-muted)]">
                <ShieldCheck
                  className="w-4 h-4 shrink-0 text-[var(--np-teal)]"
                  aria-hidden="true"
                />
                <span>{t.hero.privacyNote}</span>
              </p>
            </div>
          </div>

          {/* Mobile / Tablet compact portrait below CTA */}
          <div className="lg:hidden mt-8 hero-portrait-anim">
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_45px_-20px_rgba(19,46,99,0.22)] border-2 border-white/80 aspect-[16/9] max-w-xl bg-white">
              <img
                src={heroCitizen}
                alt={t.hero.imageAlt}
                className="w-full h-full object-cover object-[78%_20%] hero-photo-tint"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4 Overlapping Rounded Floating Action Cards */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 lg:-mt-20 pb-8 sm:pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {actions.map((action, idx) => {
            const meta = CARD_META[idx] ?? CARD_META[0];
            const Icon = meta.icon;

            return (
              <div
                key={action.id}
                id={action.id === 'districts' ? 'district-offices' : undefined}
                className={`quick-card-anim quick-card-delay-${idx} flex`}
              >
                <button
                  type="button"
                  onClick={() => onSelectAction(action.id)}
                  className="quick-card group flex flex-col items-center justify-center text-center w-full rounded-2xl bg-white border border-[var(--np-border)] shadow-[0_14px_34px_-16px_rgba(19,46,99,0.16)] px-4 py-6 sm:px-6 sm:py-7 cursor-pointer"
                >
                  <span
                    className="quick-card-icon inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl mb-4 transition-transform duration-300 shadow-xs"
                    style={{
                      backgroundColor: meta.bgVar,
                      color: meta.colorVar,
                    }}
                  >
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2} aria-hidden="true" />
                  </span>

                  <span className="font-bold text-[0.9375rem] sm:text-[1.03125rem] text-[var(--np-ink)] leading-[1.3] group-hover:text-[var(--np-primary)] transition-colors">
                    {action.title}
                  </span>

                  {action.shortDesc && (
                    <span className="mt-1.5 text-xs text-[var(--np-muted)] hidden sm:block">
                      {action.shortDesc}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
