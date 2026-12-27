import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal.jsx';

export function ServicesSection({ t, onSelectPathway }) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-14 sm:py-20 border-y border-[var(--np-border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--np-bg-soft)] text-[var(--np-primary)] text-xs font-bold tracking-wide uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--np-accent)]" aria-hidden="true" />
            <span>{t.services.eyebrow}</span>
          </div>
          <h2
            id="services-heading"
            className="text-[1.75rem] sm:text-[2.2rem] font-extrabold text-[var(--np-ink)] leading-[1.18] tracking-[-0.02em]"
          >
            {t.services.heading}
          </h2>
          <p className="mt-3 text-base sm:text-[1.0625rem] text-[var(--np-muted)] leading-[1.6]">
            {t.services.subheading}
          </p>
        </Reveal>

        {/* Clean 4-step calm journey grid with subtle connecting line on desktop */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-gradient-to-r from-[var(--np-primary-soft)] via-[var(--np-border)] to-[var(--np-accent-soft)] pointer-events-none"
          />

          {t.services.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90} className="flex">
              <button
                type="button"
                onClick={() => onSelectPathway(item.id)}
                className="group relative flex flex-col text-left w-full rounded-2xl bg-[var(--np-bg)] hover:bg-white border border-[var(--np-border)] hover:border-[var(--np-primary)]/40 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-18px_rgba(19,46,99,0.2)] cursor-pointer"
              >
                <span className="relative z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border-2 border-[var(--np-primary)]/25 text-[var(--np-primary)] font-extrabold text-sm tabular-nums shadow-xs transition-all duration-300 group-hover:bg-[var(--np-primary)] group-hover:text-white group-hover:border-[var(--np-primary)] group-hover:scale-110">
                  {item.step}
                </span>

                <h3 className="mt-5 text-[1.125rem] font-bold text-[var(--np-ink)] leading-[1.3] group-hover:text-[var(--np-primary)] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2 mb-5 text-[0.9rem] text-[var(--np-muted)] leading-[1.6] flex-1">
                  {item.description}
                </p>

                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-[var(--np-primary)]">
                  <span>{t.services.viewPathway}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
