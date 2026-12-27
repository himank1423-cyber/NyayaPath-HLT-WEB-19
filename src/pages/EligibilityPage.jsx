import { useMemo } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Info,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import servicesData from '../data/services.json';
import districtsData from '../data/districts.json';
import { PageHeaderBanner } from '../components/PageHeaderBanner.jsx';
import { JourneyBar } from '../components/JourneyBar.jsx';
import { DistrictSearchSelect } from '../components/DistrictSearchSelect.jsx';

export function EligibilityPage({ lang, journey, setJourney, onNavigate, onLoadDemo }) {
  const isHi = lang === 'hi';
  const { problemId, districtId, categories, incomeStatus, hasActiveMatter } = journey;

  const selectedProblem = useMemo(
    () => servicesData.problemCategories.find((p) => p.id === problemId) ?? null,
    [problemId]
  );

  const selectedCategoryObjects = useMemo(
    () => servicesData.section12Categories.filter((c) => categories.includes(c.id)),
    [categories]
  );

  const toggleCategory = (id) => {
    setJourney((prev) => {
      const exists = prev.categories.includes(id);
      return {
        ...prev,
        demoLabel: null,
        categories: exists
          ? prev.categories.filter((c) => c !== id)
          : [...prev.categories, id],
      };
    });
  };

  const resetForm = () => {
    setJourney((prev) => ({
      ...prev,
      demoLabel: null,
      problemId: '',
      categories: [],
      incomeStatus: '',
      hasActiveMatter: '',
    }));
  };

  // Transparent, non-binding guidance logic (never guarantees eligibility)
  const outcome = useMemo(() => {
    const hasSection12 = categories.length > 0;
    const isAnswered = Boolean(problemId) && (hasSection12 || incomeStatus !== '');

    if (!isAnswered) {
      return {
        type: 'more-info',
        badge: isHi ? 'अभी कुछ और जानकारी चाहिए' : 'Please answer a bit more',
        tone: 'neutral',
        headline: isHi
          ? 'ऊपर अपनी समस्या और लागू विकल्प चुनें'
          : 'Pick your problem and tick any boxes that fit you',
        summary: isHi
          ? 'आपकी कोई जानकारी किसी सर्वर पर नहीं जाती। जवाब चुनते ही यहाँ आसान सुझाव दिखेंगे।'
          : 'Nothing you pick is sent to a server. Your simple next steps will appear here as soon as you choose.',
      };
    }

    if (hasSection12 || incomeStatus === 'within') {
      return {
        type: 'aligned',
        badge: isHi
          ? 'आपको मुफ़्त मदद मिल सकती है — दफ़्तर में पक्का करें'
          : 'You may qualify — confirm at office',
        tone: 'teal',
        headline: isHi
          ? 'आपके जवाब के अनुसार आपको मुफ़्त कानूनी मदद मिल सकती है।'
          : 'Based on your answers, you may be able to ask for free legal help.',
        summary: isHi
          ? 'अंतिम फ़ैसला हमेशा सरकारी कानूनी मदद दफ़्तर (DLSA/TLSC) करता है। वह यह भी देखता है कि आपके पास केस का असली कारण है (धारा 13)। यह पक्की गारंटी नहीं है।'
          : 'Only the official Legal Services Authority makes the final decision. They also check if you have a genuine reason for the case (Section 13). This result is a guide, not a promise.',
      };
    }

    if (incomeStatus === 'unsure' || hasActiveMatter === 'unsure') {
      return {
        type: 'verify',
        badge: isHi ? 'दफ़्तर में पूछकर पक्का करें' : 'Please check with official office',
        tone: 'amber',
        headline: isHi
          ? 'सही जानकारी के लिए सीधे सरकारी दफ़्तर में पूछें।'
          : 'Please ask your official district office to confirm.',
        summary: isHi
          ? 'MPSLSA के अनुसार मध्य प्रदेश में सालाना आय सीमा ₹2,00,000 है। अगर आपको अपनी आय या नियम पक्का नहीं पता, तो जिला दफ़्तर या 15100 पर कॉल करके पूछें।'
          : 'In Madhya Pradesh, MPSLSA lists a yearly income limit of ₹2,00,000. If you are not sure about your income or category, call your district office or dial 15100.',
      };
    }

    return {
      type: 'verify',
      badge: isHi ? 'दफ़्तर में पूछकर पक्का करें' : 'Please check with official office',
      tone: 'amber',
      headline: isHi
        ? 'आपने धारा 12 की कोई श्रेणी नहीं चुनी है।'
        : 'None of the free-help groups were ticked.',
      summary: isHi
        ? 'फिर भी, आप आसान सलाह या लोक अदालत की जानकारी के लिए अपने जिला दफ़्तर (DLSA), तहसील दफ़्तर (TLSC) या 15100 पर कॉल कर सकते हैं।'
        : 'You can still ask your district office (DLSA), tehsil office (TLSC), or call 15100 for basic advice or Lok Adalat help.',
    };
  }, [categories.length, incomeStatus, problemId, hasActiveMatter, isHi]);

  const outcomeStyles = {
    teal: {
      box: 'bg-[var(--np-teal-soft)] border-[var(--np-teal)]',
      badge: 'bg-[var(--np-teal)] text-white',
      icon: CheckCircle2,
      iconColor: 'text-[var(--np-teal)]',
    },
    amber: {
      box: 'bg-[var(--np-accent-soft)] border-[var(--np-accent)]',
      badge: 'bg-[var(--np-accent-ink)] text-white',
      icon: AlertCircle,
      iconColor: 'text-[var(--np-accent-ink)]',
    },
    neutral: {
      box: 'bg-white border-[var(--np-border)]',
      badge: 'bg-[var(--np-primary-deep)] text-white',
      icon: HelpCircle,
      iconColor: 'text-[var(--np-primary-deep)]',
    },
  }[outcome.tone];

  const OutcomeIcon = outcomeStyles.icon;

  return (
    <div>
      <PageHeaderBanner
        lang={lang}
        eyebrow={isHi ? 'कदम 01 · आसान सवाल' : 'Step 01 · Easy Questions'}
        title={isHi ? 'जांचें: क्या मुफ़्त कानूनी मदद मिल सकती है?' : 'Check If You Can Get Free Help'}
        description={
          isHi
            ? 'कुछ आसान सवालों के जवाब दें। यह केवल सामान्य जानकारी है — अंतिम फ़ैसला हमेशा सरकारी दफ़्तर करता है।'
            : 'Answer a few short questions to see if the law may cover you. Only the official Legal Services Authority makes the final decision.'
        }
      />

      <JourneyBar currentRoute="eligibility" lang={lang} onNavigate={onNavigate} />

      <div className="bg-[var(--np-bg)] py-10 sm:py-14 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Active demo banner when loaded from fictional walkthrough */}
          {journey.demoLabel && (
            <div className="mb-6 p-4 rounded-2xl bg-[var(--np-accent-soft)] border border-[var(--np-accent)]/40 border-l-4 border-l-[var(--np-accent)] flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[var(--np-ink)]">
                <span className="font-bold text-[var(--np-accent-ink)]">
                  {isHi ? 'काल्पनिक उदाहरण सक्रिय: ' : 'Fictional Demonstration Loaded: '}
                </span>
                {journey.demoLabel}
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-[var(--np-primary-deep)] underline cursor-pointer"
              >
                {isHi ? 'रीसेट करें' : 'Clear demo'}
              </button>
            </div>
          )}

          {/* Quick sample demo switcher */}
          <div className="mb-8 flex flex-wrap items-center gap-2.5 text-sm">
            <span className="font-semibold text-[var(--np-muted)]">
              {isHi ? 'काल्पनिक डेमो देखें:' : 'Try a fictional demo:'}
            </span>
            {servicesData.demoJourneys.map((demo) => (
              <button
                key={demo.id}
                type="button"
                onClick={() => onLoadDemo(demo.id, 'eligibility')}
                className="px-3.5 py-1.5 rounded-full bg-white border border-[var(--np-border)] text-xs sm:text-sm font-semibold text-[var(--np-primary)] hover:border-[var(--np-primary)] hover:bg-[var(--np-bg-soft)] transition-colors cursor-pointer"
              >
                {isHi ? `${demo.nameHi} (${demo.districtLabelHi})` : `${demo.name} (${demo.districtLabel})`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left questionnaire */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Problem category */}
              <div className="bg-white rounded-2xl border border-[var(--np-border)] shadow-[0_10px_28px_-18px_rgba(23,59,67,0.14)] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h2 className="text-lg font-bold text-[var(--np-ink)]">
                    {isHi ? '1. आपको किस बात में मदद चाहिए?' : '1. What problem do you need help with?'}
                  </h2>
                  {(problemId || categories.length > 0 || incomeStatus) && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--np-muted)] hover:text-[var(--np-primary-deep)] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isHi ? 'रीसेट' : 'Reset'}</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {servicesData.problemCategories.map((p) => {
                    const active = problemId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() =>
                          setJourney((prev) => ({ ...prev, demoLabel: null, problemId: p.id }))
                        }
                        aria-pressed={active}
                        className={`text-left px-4 py-3 min-h-[48px] rounded-xl border text-[0.9375rem] font-medium transition-all duration-200 cursor-pointer ${
                          active
                            ? 'bg-[var(--np-primary)] text-white border-[var(--np-primary)] shadow-sm'
                            : 'bg-[var(--np-bg)] text-[var(--np-ink)] border-[var(--np-border)] hover:border-[var(--np-primary)]/60 hover:bg-[var(--np-bg-soft)]/50'
                        }`}
                      >
                        {isHi ? p.labelHi : p.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Optional district */}
              <div className="bg-white rounded-2xl border border-[var(--np-border)] shadow-[0_10px_28px_-18px_rgba(23,59,67,0.14)] p-6 sm:p-7">
                <h2 className="text-lg font-bold text-[var(--np-ink)] mb-1.5">
                  {isHi ? '2. आपका जिला कौन-सा है? (ज़्यादा जानकारी के लिए)' : '2. Which district do you live in? (Optional)'}
                </h2>
                <p className="text-sm text-[var(--np-muted)] mb-4">
                  {isHi
                    ? 'अपना जिला चुनें ताकि अगले कदम में आपके जिले का फ़ोन नंबर और दफ़्तर दिखे।'
                    : 'Pick your district so we can show your local office phone and email next.'}
                </p>
                <DistrictSearchSelect
                  districts={districtsData.districts}
                  value={districtId}
                  onChange={(val) => setJourney((prev) => ({ ...prev, districtId: val }))}
                  lang={lang}
                  id="eligibility-district"
                />
              </div>

              {/* Step 3: Multi-select Section 12 categories */}
              <div className="bg-white rounded-2xl border border-[var(--np-border)] shadow-[0_10px_28px_-18px_rgba(23,59,67,0.14)] p-6 sm:p-7">
                <h2 className="text-lg font-bold text-[var(--np-ink)] mb-1.5">
                  {isHi
                    ? '3. क्या इनमें से कोई बात आप पर लागू होती है? (एक या ज़्यादा चुनें)'
                    : '3. Do any of these apply to you? (Tick all that fit)'}
                </h2>
                <p className="text-sm text-[var(--np-muted)] mb-4">
                  {isHi
                    ? 'ये समूह कानून की धारा 12 में दिए गए हैं। मध्य प्रदेश में सालाना आय सीमा ₹2,00,000 है।'
                    : 'Section 12 is the law listing who can ask for free legal help. In MP, the listed yearly income limit is ₹2,00,000.'}
                </p>

                <div className="space-y-2.5">
                  {servicesData.section12Categories.map((cat) => {
                    const checked = categories.includes(cat.id);
                    return (
                      <label
                        key={cat.id}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[var(--np-teal-soft)] border-[var(--np-teal)]'
                            : 'bg-[var(--np-bg)] border-[var(--np-border)] hover:border-[var(--np-primary)]/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(cat.id)}
                          className="mt-1 w-4 h-4 accent-[var(--np-primary)] shrink-0 cursor-pointer"
                        />
                        <span className="flex-1 min-w-0">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-[0.9375rem] font-semibold text-[var(--np-primary-deep)]">
                              {isHi ? cat.labelHi : cat.label}
                            </span>
                            <span className="text-[0.6875rem] font-bold px-2 py-0.5 rounded bg-white border border-[var(--np-border)] text-[var(--np-muted)]">
                              {isHi ? `धारा ${cat.clause}` : `Sec. ${cat.clause}`}
                            </span>
                          </span>
                          <span className="block mt-0.5 text-xs text-[var(--np-muted)]">
                            {isHi ? cat.noteHi : cat.note}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Simple context questions */}
              <div className="bg-white rounded-2xl border border-[var(--np-border)] shadow-[0_10px_28px_-18px_rgba(23,59,67,0.14)] p-6 sm:p-7 space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-[var(--np-primary-deep)] mb-1.5">
                    {isHi
                      ? '4. आपकी सालाना कमाई कितनी है?'
                      : '4. What is your yearly income?'}
                  </h2>
                  <p className="text-xs text-[var(--np-muted)] mb-3">
                    {isHi
                      ? 'नोट: महिलाएँ, बच्चे, SC/ST और कई अन्य समूहों के लिए आय सीमा ज़रूरी नहीं है।'
                      : 'Note: Women, children, SC/ST members, and several other groups do not have to meet the income limit.'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'within', en: 'At or below ₹2,00,000 / year', hi: '₹2,00,000/वर्ष या उससे कम' },
                      { id: 'above', en: 'Above ₹2,00,000 / year', hi: '₹2,00,000/वर्ष से अधिक' },
                      { id: 'unsure', en: 'Not sure', hi: 'निश्चित नहीं हूँ' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={incomeStatus === opt.id}
                        onClick={() =>
                          setJourney((prev) => ({
                            ...prev,
                            incomeStatus: opt.id,
                            categories:
                              opt.id === 'within' && !prev.categories.includes('income')
                                ? [...prev.categories, 'income']
                                : prev.categories,
                          }))
                        }
                        className={`px-3.5 py-3 min-h-[48px] rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                          incomeStatus === opt.id
                            ? 'bg-[var(--np-primary)] text-white border-[var(--np-primary)] shadow-sm'
                            : 'bg-[var(--np-bg)] text-[var(--np-ink)] border-[var(--np-border)] hover:border-[var(--np-primary)]/60'
                        }`}
                      >
                        {isHi ? opt.hi : opt.en}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[var(--np-bg-soft)]">
                  <h2 className="text-base font-bold text-[var(--np-primary-deep)] mb-3">
                    {isHi
                      ? '5. क्या अभी कोई कोर्ट केस, नोटिस या गिरफ्तारी चल रही है?'
                      : '5. Do you already have a court case, notice, or police arrest?'}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'yes', en: 'Yes', hi: 'हाँ' },
                      { id: 'no', en: 'Not yet', hi: 'अभी नहीं' },
                      { id: 'unsure', en: 'Not sure', hi: 'निश्चित नहीं हूँ' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={hasActiveMatter === opt.id}
                        onClick={() =>
                          setJourney((prev) => ({ ...prev, hasActiveMatter: opt.id }))
                        }
                        className={`px-3.5 py-3 min-h-[44px] rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                          hasActiveMatter === opt.id
                            ? 'bg-[var(--np-primary)] text-white border-[var(--np-primary)] shadow-sm'
                            : 'bg-[var(--np-bg)] text-[var(--np-ink)] border-[var(--np-border)] hover:border-[var(--np-primary)]/60'
                        }`}
                      >
                        {isHi ? opt.hi : opt.en}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right sticky guidance result */}
            <aside className="lg:col-span-5 lg:sticky lg:top-[132px] space-y-5">
              <div
                aria-live="polite"
                className={`rounded-2xl border-2 shadow-[0_14px_34px_-20px_rgba(23,59,67,0.18)] p-6 sm:p-7 ${outcomeStyles.box}`}
              >
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${outcomeStyles.badge}`}
                >
                  <OutcomeIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{outcome.badge}</span>
                </span>

                <h2 className="mt-4 text-xl font-bold text-[var(--np-primary-deep)] leading-snug">
                  {outcome.headline}
                </h2>
                <p className="mt-2.5 text-[0.9375rem] text-[var(--np-ink)] leading-relaxed">
                  {outcome.summary}
                </p>

                {/* Problem-specific orientation */}
                {selectedProblem && (
                  <div className="mt-5 pt-4 border-t border-black/10">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--np-primary-deep)] mb-1">
                      {isHi ? 'चयनित विषय मार्गदर्शन' : 'Selected topic guidance'}
                    </p>
                    <p className="text-sm text-[var(--np-ink)] leading-relaxed">
                      {isHi ? selectedProblem.shortGuidanceHi : selectedProblem.shortGuidance}
                    </p>
                  </div>
                )}

                {/* Selected Section 12 criteria recap */}
                {selectedCategoryObjects.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-black/10">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--np-primary-deep)] mb-2">
                      {isHi ? 'चुने गए प्रासंगिक मानदंड' : 'Selected criteria to mention'}
                    </p>
                    <ul className="space-y-1.5 text-sm text-[var(--np-ink)]">
                      {selectedCategoryObjects.map((cat) => (
                        <li key={cat.id} className="flex items-start gap-2">
                          <span className="font-bold text-[var(--np-teal)] shrink-0">
                            {cat.clause}:
                          </span>
                          <span>{isHi ? cat.labelHi : cat.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Next-step action buttons carrying state */}
                <div className="mt-6 pt-5 border-t border-black/10 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('districts')}
                    className="btn-shine inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-[var(--np-primary)] text-white font-semibold text-sm hover:bg-[var(--np-primary-hover)] transition-colors cursor-pointer"
                  >
                    <span>
                      {isHi ? 'अपना जिला कार्यालय खोजें' : 'Find Your District Office'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('documents')}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-white border border-[var(--np-primary)]/35 text-[var(--np-primary)] font-semibold text-sm hover:bg-[var(--np-bg-soft)]/50 transition-colors cursor-pointer"
                  >
                    <span>
                      {isHi ? 'कागज़ों की सूची देखें' : 'Documents You May Need'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('knowledge')}
                    className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3 py-1.5 text-xs font-semibold text-[var(--np-primary)] hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isHi ? 'आसान शब्दों में धारा 12 और 13 पढ़ें' : 'Read simple rules (Sections 12 & 13)'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Official source reference */}
              <div className="bg-white rounded-2xl border border-[var(--np-border)] p-4 flex items-start gap-2.5 text-xs text-[var(--np-muted)] leading-relaxed">
                <Info className="w-4 h-4 text-[var(--np-primary-deep)] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p>
                    {isHi
                      ? servicesData.mpIncomeLimit.noteHi
                      : servicesData.mpIncomeLimit.noteEn}
                  </p>
                  <a
                    href={servicesData.mpIncomeLimit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 font-semibold text-[var(--np-primary)] hover:underline"
                  >
                    <span>
                      {isHi ? 'आधिकारिक स्रोत: MPSLSA विधिक सहायता पृष्ठ' : 'Official source: MPSLSA Legal Aid page'}
                    </span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
