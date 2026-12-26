import { Check } from 'lucide-react';
import courthouseImage from '../assets/supreme-court-grounds-real.jpg';

export function HumanSection({ t }) {
  return (
    <section
      id="guidance"
      aria-labelledby="guidance-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Supporting authentic documentary photograph */}
          <figure className="lg:col-span-6">
            <div className="overflow-hidden rounded-md border border-[#E3DDD1] bg-[#F7F5F0]">
              <img
                src={courthouseImage}
                alt={t.human.imageAlt}
                className="w-full aspect-[4/3] object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 pl-3 border-l-2 border-[#D99A32] text-[0.875rem] text-[#4A5968] leading-relaxed">
              {t.human.imageCaption}
            </figcaption>
          </figure>

          {/* Editorial narrative */}
          <div className="lg:col-span-6 lg:pl-2">
            <div className="flex items-center gap-3 mb-3.5">
              <span
                className="w-7 h-[3px] bg-[#287C78] shrink-0"
                aria-hidden="true"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#1F6562]">
                {t.human.eyebrow}
              </p>
            </div>

            <h2
              id="guidance-heading"
              className="text-[1.75rem] sm:text-[2.125rem] font-bold text-[#173B66] leading-[1.22] tracking-[-0.01em]"
            >
              {t.human.heading}
            </h2>

            <div className="mt-5 space-y-4 text-base text-[#364452] leading-[1.7] max-w-[56ch]">
              {t.human.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Clean hairline-divided principles — no extra boxes */}
            <ul className="mt-8 border-t border-[#E3DDD1] divide-y divide-[#E3DDD1]">
              {t.human.pillars.map((pillar) => (
                <li key={pillar.title} className="py-4 flex items-start gap-3.5">
                  <span
                    className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#EBF4F3] text-[#1F6562] shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="text-[0.96875rem] font-bold text-[#173B66]">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-[0.9375rem] text-[#4A5968] leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
