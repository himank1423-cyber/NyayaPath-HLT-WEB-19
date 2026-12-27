import { Check } from 'lucide-react';
import courthouseImage from '../assets/supreme-court-grounds-real.jpg';
import { Reveal } from './Reveal.jsx';

export function HumanSection({ t }) {
  return (
    <section
      id="guidance"
      aria-labelledby="guidance-heading"
      className="bg-white py-16 sm:py-22"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Supporting authentic documentary photograph */}
          <Reveal direction="left" className="lg:col-span-6">
            <figure>
              <div className="group overflow-hidden rounded-3xl border border-[var(--np-border)] bg-[var(--np-bg)] shadow-[0_22px_48px_-24px_rgba(19,46,99,0.2)]">
                <img
                  src={courthouseImage}
                  alt={t.human.imageAlt}
                  className="w-full aspect-[4/3] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3.5 pl-3.5 border-l-3 border-[var(--np-accent)] text-[0.84rem] text-[var(--np-muted)] leading-relaxed">
                {t.human.imageCaption}
              </figcaption>
            </figure>
          </Reveal>

          {/* Editorial narrative */}
          <Reveal direction="right" delay={100} className="lg:col-span-6 lg:pl-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--np-bg-soft)] text-[var(--np-primary)] text-xs font-bold tracking-wide uppercase mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--np-accent)]" aria-hidden="true" />
              <span>{t.human.eyebrow}</span>
            </div>

            <h2
              id="guidance-heading"
              className="text-[1.75rem] sm:text-[2.2rem] font-extrabold text-[var(--np-ink)] leading-[1.18] tracking-[-0.02em]"
            >
              {t.human.heading}
            </h2>

            <div className="mt-5 space-y-4 text-base text-[var(--np-muted)] leading-[1.7] max-w-[56ch]">
              {t.human.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <ul className="mt-8 border-t border-[var(--np-border)] divide-y divide-[var(--np-border)]">
              {t.human.pillars.map((pillar, idx) => (
                <Reveal
                  key={pillar.title}
                  as="li"
                  delay={140 + idx * 80}
                  className="py-4 flex items-start gap-3.5"
                >
                  <span
                    className="mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--np-teal-soft)] text-[var(--np-teal)] shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-4 h-4" strokeWidth={2.6} />
                  </span>
                  <div>
                    <h3 className="text-[0.98rem] font-bold text-[var(--np-ink)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-[0.92rem] text-[var(--np-muted)] leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
