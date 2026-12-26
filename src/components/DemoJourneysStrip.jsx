import { ArrowRight, UserCheck, MapPin, FolderOpen } from 'lucide-react';
import servicesData from '../data/services.json';

export function DemoJourneysStrip({ lang, onLoadDemo }) {
  const isHi = lang === 'hi';

  return (
    <section
      id="demos"
      aria-labelledby="demos-heading"
      className="bg-[#ECE8DF]/55 py-12 sm:py-14 border-b border-[#E3DDD1]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.09em] text-[#8F5F10] mb-1.5">
              {isHi ? 'काल्पनिक उदाहरण · डेमो यात्राएँ' : 'Fictional Demonstrations · Guided Walkthroughs'}
            </p>
            <h2
              id="demos-heading"
              className="text-xl sm:text-2xl font-bold text-[#173B66]"
            >
              {isHi
                ? 'देखें कि पूरा मार्गदर्शन कैसे काम करता है'
                : 'See how the complete user journey works'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#4A5968] max-w-md">
            {isHi
              ? 'नीचे दिए गए दोनों उदाहरण पूरी तरह काल्पनिक हैं और केवल वेबसाइट की प्रक्रिया दिखाने के लिए बनाए गए हैं।'
              : 'Both scenarios below are fictional demonstrations created solely to show how NyayaPath guides a user end-to-end.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {servicesData.demoJourneys.map((demo) => (
            <article
              key={demo.id}
              className="bg-white rounded-md border border-[#DDD7CB] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FBF4E7] border border-[#EED29E] text-[0.6875rem] font-bold uppercase tracking-wide text-[#8F5F10]">
                    <UserCheck className="w-3 h-3" aria-hidden="true" />
                    <span>{isHi ? demo.badgeHi : demo.badge}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4A5968]">
                    <MapPin className="w-3.5 h-3.5 text-[#287C78]" aria-hidden="true" />
                    <span>{isHi ? demo.districtLabelHi : demo.districtLabel}</span>
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#173B66]">
                  {isHi ? demo.nameHi : demo.name} — {isHi ? demo.problemLabelHi : demo.problemLabel}
                </h3>
                <p className="mt-2 text-sm text-[#4A5968] leading-relaxed">
                  {isHi ? demo.scenarioHi : demo.scenario}
                </p>

                <ol className="mt-4 space-y-1.5 text-xs sm:text-[0.8125rem] text-[#364452] list-decimal list-inside">
                  {(isHi ? demo.stepsHi : demo.steps).slice(0, 3).map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 pt-4 border-t border-[#EEEAE2] flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onLoadDemo(demo.id, 'eligibility')}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-md bg-[#173B66] text-white text-xs sm:text-sm font-semibold hover:bg-[#122F52] transition-colors cursor-pointer"
                >
                  <span>{isHi ? 'डेमो यात्रा चलाएँ' : 'Load demo journey'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onLoadDemo(demo.id, 'districts')}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-md bg-[#F7F5F0] border border-[#CFC8BA] text-[#173B66] text-xs sm:text-sm font-semibold hover:bg-[#ECE8DF] transition-colors cursor-pointer"
                >
                  <span>{isHi ? 'जिला कार्यालय देखें' : 'Jump to district'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onLoadDemo(demo.id, 'documents')}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-md bg-white border border-[#CFC8BA] text-[#1F6562] text-xs sm:text-sm font-semibold hover:bg-[#EBF4F3] transition-colors cursor-pointer"
                >
                  <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isHi ? 'चेकलिस्ट' : 'Checklist'}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
