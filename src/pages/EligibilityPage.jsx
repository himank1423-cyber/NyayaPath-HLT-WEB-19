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
        badge: isHi ? 'अधिक जानकारी आवश्यक हो सकती है' : 'More information may be required',
        tone: 'neutral',
        headline: isHi
          ? 'ऊपर समस्या का प्रकार और लागू श्रेणियाँ चुनें'
          : 'Select your problem type and any applicable Section 12 criteria above',
        summary: isHi
          ? 'हम कोई व्यक्तिगत डेटा संग्रहीत नहीं करते। आपकी चुनी हुई श्रेणियों के आधार पर यहाँ सामान्य मार्गदर्शन और अगले कदम दिखेंगे।'
          : 'Nothing you select is uploaded or stored on any server. Based on your selections, you will see general guidance and practical next steps here.',
      };
    }

    if (hasSection12 || incomeStatus === 'within') {
      return {
        type: 'aligned',
        badge: isHi
          ? 'पात्रता से मेल खाता प्रतीत होता है — स्थानीय पुष्टि करें'
          : 'Appears aligned — confirm locally',
        tone: 'teal',
        headline: isHi
          ? 'आपकी चुनी गई श्रेणियाँ धारा 12 मानदंडों से मेल खा सकती हैं।'
          : 'Your selected criteria appear aligned with Section 12 of the Legal Services Authorities Act, 1987.',
        summary: isHi
          ? 'अंतिम पात्रता का निर्धारण सदैव संबंधित विधिक सेवा प्राधिकरण द्वारा किया जाता है (धारा 13 के अंतर्गत प्रथम दृष्टया मामले की समीक्षा सहित)। यह परिणाम निःशुल्क कानूनी प्रतिनिधित्व की गारंटी नहीं है।'
          : 'Final eligibility is always determined by the relevant Legal Services Authority (including review of a prima facie case under Section 13). This guidance is not a legal decision or a guarantee of free legal representation.',
      };
    }

    if (incomeStatus === 'unsure' || hasActiveMatter === 'unsure') {
      return {
        type: 'verify',
        badge: isHi ? 'सत्यापन आवश्यक' : 'Needs verification',
        tone: 'amber',
        headline: isHi
          ? 'सीधे आधिकारिक प्राधिकरण से पुष्टि करना आवश्यक है।'
          : 'Your situation needs direct verification with an official Legal Services Authority.',
        summary: isHi
          ? 'मध्य प्रदेश में MPSLSA के अनुसार धारा 12(h) वार्षिक आय सीमा ₹2,00,000 है। यदि आप आय या किसी श्रेणी को लेकर निश्चित नहीं हैं, तो कृपया अपने जिला DLSA या 15100 पर पुष्टि करें।'
          : 'Per MPSLSA, the listed annual income limit u/s 12(h) in Madhya Pradesh is ₹2,00,000. Since income or category details are unsure, please verify directly with your District DLSA or call 15100.',
      };
    }

    return {
      type: 'verify',
      badge: isHi ? 'सत्यापन आवश्यक' : 'Needs verification',
      tone: 'amber',
      headline: isHi
        ? 'चयनित विकल्पों में कोई सीधी धारा 12 श्रेणी नहीं चुनी गई है।'
        : 'No Section 12 category was selected alongside your income response.',
      summary: isHi
        ? 'फिर भी प्रारंभिक कानूनी मार्गदर्शन, लोक अदालत जानकारी या अपवाद/अद्यतन नियमों की पुष्टि के लिए अपने जिला DLSA, तहसील TLSC या NALSA हेल्पलाइन 15100 से संपर्क करें।'
        : 'You can still contact your District DLSA, nearest TLSC, or the NALSA helpline 15100 to ask about initial legal guidance, Lok Adalat options, or any applicable category rules.',
    };
  }, [categories.length, incomeStatus, problemId, hasActiveMatter, isHi]);

  const outcomeStyles = {
    teal: {
      box: 'bg-[#EBF4F3] border-[#287C78]',
      badge: 'bg-[#1F6562] text-white',
      icon: CheckCircle2,
      iconColor: 'text-[#1F6562]',
    },
    amber: {
      box: 'bg-[#FBF4E7] border-[#D99A32]',
      badge: 'bg-[#8F5F10] text-white',
      icon: AlertCircle,
      iconColor: 'text-[#8F5F10]',
    },
    neutral: {
      box: 'bg-white border-[#DDD7CB]',
      badge: 'bg-[#173B66] text-white',
      icon: HelpCircle,
      iconColor: 'text-[#173B66]',
    },
  }[outcome.tone];

  const OutcomeIcon = outcomeStyles.icon;

  return (
    <div>
      <PageHeaderBanner
        lang={lang}
        eyebrow={isHi ? 'सेवा 01 · निर्देशित मार्गदर्शिका' : 'Service 01 · Guided Questionnaire'}
        title={isHi ? 'विधिक सहायता पात्रता जांचें' : 'Check Legal Aid Eligibility'}
        description={
          isHi
            ? 'विधिक सेवा प्राधिकरण अधिनियम, 1987 की धारा 12 और 13 के आधार पर अपनी स्थिति समझें। यह केवल सामान्य जानकारी है — अंतिम निर्णय आधिकारिक प्राधिकरण का होता है।'
            : 'Explore whether your situation may align with Sections 12 and 13 of the Legal Services Authorities Act, 1987. This tool gives general orientation only — final decisions rest with the relevant official authority.'
        }
      />

      <JourneyBar currentRoute="eligibility" lang={lang} onNavigate={onNavigate} />

      <div className="bg-[#F7F5F0] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Active demo banner when loaded from fictional walkthrough */}
          {journey.demoLabel && (
            <div className="mb-6 p-4 rounded-md bg-[#FBF4E7] border-l-4 border-[#D99A32] flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#1F2933]">
                <span className="font-bold text-[#8F5F10]">
                  {isHi ? 'काल्पनिक उदाहरण सक्रिय: ' : 'Fictional Demonstration Loaded: '}
                </span>
                {journey.demoLabel}
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-[#173B66] underline cursor-pointer"
              >
                {isHi ? 'रीसेट करें' : 'Clear demo'}
              </button>
            </div>
          )}

          {/* Quick sample demo switcher */}
          <div className="mb-8 flex flex-wrap items-center gap-2.5 text-sm">
            <span className="font-semibold text-[#4A5968]">
              {isHi ? 'काल्पनिक डेमो देखें:' : 'Try a fictional demo:'}
            </span>
            {servicesData.demoJourneys.map((demo) => (
              <button
                key={demo.id}
                type="button"
                onClick={() => onLoadDemo(demo.id, 'eligibility')}
                className="px-3 py-1.5 rounded-md bg-white border border-[#CFC8BA] text-xs sm:text-sm font-medium text-[#173B66] hover:border-[#173B66] hover:bg-[#EBF0F6] transition-colors cursor-pointer"
              >
                {isHi ? `${demo.nameHi} (${demo.districtLabelHi})` : `${demo.name} (${demo.districtLabel})`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left questionnaire */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Problem category */}
              <div className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h2 className="text-lg font-bold text-[#173B66]">
                    {isHi ? '1. आपकी समस्या किस श्रेणी में आती है?' : '1. What type of legal issue are you facing?'}
                  </h2>
                  {(problemId || categories.length > 0 || incomeStatus) && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A5968] hover:text-[#173B66] cursor-pointer"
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
                        className={`text-left px-4 py-3 min-h-[48px] rounded-md border text-[0.9375rem] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#173B66] text-white border-[#173B66]'
                            : 'bg-[#FAF9F6] text-[#1F2933] border-[#DDD7CB] hover:border-[#173B66]/60 hover:bg-[#F2EFE8]'
                        }`}
                      >
                        {isHi ? p.labelHi : p.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Optional district */}
              <div className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-7">
                <h2 className="text-lg font-bold text-[#173B66] mb-1.5">
                  {isHi ? '2. आपका जिला कौन-सा है? (वैकल्पिक)' : '2. Which Madhya Pradesh district is relevant? (Optional)'}
                </h2>
                <p className="text-sm text-[#4A5968] mb-4">
                  {isHi
                    ? 'जिला चुनने पर आप सीधे उस जिले के DLSA/TLSC संपर्क विवरण देख सकेंगे।'
                    : 'Selecting your district carries straight into the District Office Finder.'}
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
              <div className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-7">
                <h2 className="text-lg font-bold text-[#173B66] mb-1.5">
                  {isHi
                    ? '3. क्या आप इनमें से किसी धारा 12 श्रेणी में आते हैं? (एक से अधिक चुनें)'
                    : '3. Do any of these Section 12 categories apply? (Select all that apply)'}
                </h2>
                <p className="text-sm text-[#4A5968] mb-4">
                  {isHi
                    ? 'मध्य प्रदेश में धारा 12(h) के अंतर्गत MPSLSA द्वारा प्रकाशित वार्षिक आय सीमा ₹2,00,000 है।'
                    : 'Per MPSLSA, the listed annual income limit u/s 12(h) for Madhya Pradesh is ₹2,00,000.'}
                </p>

                <div className="space-y-2.5">
                  {servicesData.section12Categories.map((cat) => {
                    const checked = categories.includes(cat.id);
                    return (
                      <label
                        key={cat.id}
                        className={`flex items-start gap-3 p-3.5 rounded-md border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#EBF4F3] border-[#287C78]'
                            : 'bg-[#FAF9F6] border-[#DDD7CB] hover:border-[#173B66]/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(cat.id)}
                          className="mt-1 w-4 h-4 accent-[#173B66] shrink-0 cursor-pointer"
                        />
                        <span className="flex-1 min-w-0">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-[0.9375rem] font-semibold text-[#173B66]">
                              {isHi ? cat.labelHi : cat.label}
                            </span>
                            <span className="text-[0.6875rem] font-bold px-2 py-0.5 rounded bg-white border border-[#CFC8BA] text-[#4A5968]">
                              {isHi ? `धारा ${cat.clause}` : `Sec. ${cat.clause}`}
                            </span>
                          </span>
                          <span className="block mt-0.5 text-xs text-[#4A5968]">
                            {isHi ? cat.noteHi : cat.note}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Simple context questions */}
              <div className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-7 space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-[#173B66] mb-1.5">
                    {isHi
                      ? '4. वार्षिक आय स्थिति (म.प्र. ₹2,00,000 सीमा के संदर्भ में)'
                      : '4. Annual income relative to MP’s listed ₹2,00,000 limit'}
                  </h2>
                  <p className="text-xs text-[#4A5968] mb-3">
                    {isHi
                      ? 'नोट: महिला, बच्चे, SC/ST और कई अन्य धारा 12 श्रेणियाँ आय सीमा पर निर्भर नहीं करतीं।'
                      : 'Note: Women, children, SC/ST members, and several other Section 12 categories do not depend solely on income.'}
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
                        className={`px-3.5 py-3 min-h-[48px] rounded-md border text-sm font-medium transition-colors cursor-pointer ${
                          incomeStatus === opt.id
                            ? 'bg-[#174B7A] text-white border-[#174B7A]'
                            : 'bg-[#FAF9F6] text-[#1F2933] border-[#DDD7CB] hover:border-[#174B7A]/60'
                        }`}
                      >
                        {isHi ? opt.hi : opt.en}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#EEEAE2]">
                  <h2 className="text-base font-bold text-[#173B66] mb-3">
                    {isHi
                      ? '5. क्या कोई सक्रिय न्यायालय मामला, नोटिस या गिरफ्तारी स्थिति है?'
                      : '5. Is there an active court case, legal notice, or custody situation?'}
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
                        className={`px-3.5 py-3 min-h-[44px] rounded-md border text-sm font-medium transition-colors cursor-pointer ${
                          hasActiveMatter === opt.id
                            ? 'bg-[#174B7A] text-white border-[#174B7A]'
                            : 'bg-[#FAF9F6] text-[#1F2933] border-[#DDD7CB] hover:border-[#174B7A]/60'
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
                className={`rounded-md border-2 p-6 sm:p-7 ${outcomeStyles.box}`}
              >
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${outcomeStyles.badge}`}
                >
                  <OutcomeIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{outcome.badge}</span>
                </span>

                <h2 className="mt-4 text-xl font-bold text-[#173B66] leading-snug">
                  {outcome.headline}
                </h2>
                <p className="mt-2.5 text-[0.9375rem] text-[#364452] leading-relaxed">
                  {outcome.summary}
                </p>

                {/* Problem-specific orientation */}
                {selectedProblem && (
                  <div className="mt-5 pt-4 border-t border-black/10">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#173B66] mb-1">
                      {isHi ? 'चयनित विषय मार्गदर्शन' : 'Selected topic guidance'}
                    </p>
                    <p className="text-sm text-[#1F2933] leading-relaxed">
                      {isHi ? selectedProblem.shortGuidanceHi : selectedProblem.shortGuidance}
                    </p>
                  </div>
                )}

                {/* Selected Section 12 criteria recap */}
                {selectedCategoryObjects.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-black/10">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#173B66] mb-2">
                      {isHi ? 'चुने गए प्रासंगिक मानदंड' : 'Selected criteria to mention'}
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#1F2933]">
                      {selectedCategoryObjects.map((cat) => (
                        <li key={cat.id} className="flex items-start gap-2">
                          <span className="font-bold text-[#1F6562] shrink-0">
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
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md bg-[#173B66] text-white font-semibold text-sm hover:bg-[#122F52] transition-colors cursor-pointer"
                  >
                    <span>
                      {isHi ? 'अपना जिला कार्यालय खोजें' : 'Find Your District Office'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('documents')}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md bg-white border-[1.5px] border-[#173B66]/40 text-[#173B66] font-semibold text-sm hover:bg-[#F7F5F0] transition-colors cursor-pointer"
                  >
                    <span>
                      {isHi ? 'दस्तावेज़ चेकलिस्ट तैयार करें' : 'Prepare Your Documents'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('knowledge')}
                    className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3 py-1.5 text-xs font-semibold text-[#174B7A] hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isHi ? 'धारा 12 और 13 विस्तार से पढ़ें' : 'Read Sections 12 & 13 in Legal Knowledge'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Official source reference */}
              <div className="bg-white rounded-md border border-[#DDD7CB] p-4 flex items-start gap-2.5 text-xs text-[#4A5968] leading-relaxed">
                <Info className="w-4 h-4 text-[#173B66] shrink-0 mt-0.5" aria-hidden="true" />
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
                    className="mt-1.5 inline-flex items-center gap-1 font-semibold text-[#174B7A] hover:underline"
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
