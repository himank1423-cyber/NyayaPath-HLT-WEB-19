import { ArrowRight, UserCheck, MapPin, FolderOpen } from 'lucide-react';
import servicesData from '../data/services.json';
import { Reveal } from './Reveal.jsx';

export function DemoJourneysStrip({ lang, onLoadDemo }) {
  const isHi = lang === 'hi';

  return (
    <section
      id="demos"
      aria-labelledby="demos-heading"
      className="bg-[var(--np-bg-soft)]/55 py-14 sm:py-18 border-b border-[var(--np-border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-9">
          <div>
            <p className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--np-accent-soft)] text-[var(--np-accent-ink)] text-xs font-bold tracking-wide uppercase mb-2.5">
              {isHi ? 'आसान उदाहरण (काल्पनिक)' : 'Simple Examples'}
            </p>
            <h2
              id="demos-heading"
              className="text-2xl sm:text-[1.95rem] font-extrabold text-[var(--np-ink)] tracking-[-0.015em]"
            >
              {isHi
                ? 'देखें यह वेबसाइट कैसे काम करती है'
                : 'See how to use NyayaPath step by step'}
            </h2>
          </div>
          <p className="text-sm text-[var(--np-muted)] max-w-md">
            {isHi
              ? 'ये दोनों कहानियाँ सिर्फ़ समझाने के लिए हैं।'
              : 'Both stories below are simple examples to help you learn how this guide works.'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesData.demoJourneys.map((demo, idx) => (
            <Reveal key={demo.id} delay={idx * 120} className="flex">
              <article className="group w-full bg-white rounded-2xl border border-[var(--np-border)] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-18px_rgba(19,46,99,0.18)] hover:border-[var(--np-primary)]/35">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--np-accent-soft)] text-[0.7rem] font-bold uppercase tracking-wide text-[var(--np-accent-ink)]">
                      <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isHi ? demo.badgeHi : demo.badge}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--np-muted)]">
                      <MapPin className="w-3.5 h-3.5 text-[var(--np-teal)]" aria-hidden="true" />
                      <span>{isHi ? demo.districtLabelHi : demo.districtLabel}</span>
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[var(--np-ink)]">
                    {isHi ? demo.nameHi : demo.name} — {isHi ? demo.problemLabelHi : demo.problemLabel}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--np-muted)] leading-relaxed">
                    {isHi ? demo.scenarioHi : demo.scenario}
                  </p>

                  <ol className="mt-4 space-y-2 text-xs sm:text-[0.84rem] text-[var(--np-ink)]/85 list-decimal list-inside">
                    {(isHi ? demo.stepsHi : demo.steps).slice(0, 3).map((step, i) => (
                      <li key={i} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--np-border)] flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onLoadDemo(demo.id, 'eligibility')}
                    className="btn-shine inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-[var(--np-primary)] hover:bg-[var(--np-primary-hover)] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    <span>{isHi ? 'यह उदाहरण खोलें' : 'Try this example'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onLoadDemo(demo.id, 'districts')}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-[var(--np-bg-soft)] border border-[var(--np-border)] text-[var(--np-primary-deep)] text-xs sm:text-sm font-semibold hover:border-[var(--np-primary)]/40 transition-colors cursor-pointer"
                  >
                    <span>{isHi ? 'दफ़्तर देखें' : 'See office'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onLoadDemo(demo.id, 'documents')}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-white border border-[var(--np-border)] text-[var(--np-teal)] text-xs sm:text-sm font-semibold hover:bg-[var(--np-teal-soft)] transition-colors cursor-pointer"
                  >
                    <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isHi ? 'कागज़ों की सूची' : 'Papers list'}</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
