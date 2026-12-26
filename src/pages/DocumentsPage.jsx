import { useState, useEffect, useMemo } from 'react';
import {
  Plus,
  Trash2,
  Save,
  Printer,
  RotateCcw,
  ShieldCheck,
  Check,
  ArrowRight,
  Info,
} from 'lucide-react';
import servicesData from '../data/services.json';
import districtsData from '../data/districts.json';
import { PageHeaderBanner } from '../components/PageHeaderBanner.jsx';
import { JourneyBar } from '../components/JourneyBar.jsx';

const STORAGE_KEY = 'nyayapath-doc-checklists-v1';
const ACTIVE_CAT_KEY = 'nyayapath-doc-active-problem';

function readAllSaved() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function readSavedCategory() {
  try {
    return window.localStorage.getItem(ACTIVE_CAT_KEY) || '';
  } catch {
    return '';
  }
}

export function DocumentsPage({ lang, journey, setJourney, onNavigate }) {
  const isHi = lang === 'hi';
  const [fallbackCat, setFallbackCat] = useState(() => readSavedCategory() || 'maintenance');
  const activeProblemId = journey.problemId || fallbackCat;
  const [savedStore, setSavedStore] = useState(readAllSaved);
  const [customInput, setCustomInput] = useState('');
  const [savedToast, setSavedToast] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  // Persist last active problem category so full page reloads reopen the same checklist
  useEffect(() => {
    try {
      window.localStorage.setItem(ACTIVE_CAT_KEY, activeProblemId);
    } catch {
      // Ignore storage errors
    }
  }, [activeProblemId]);

  const selectedProblem = useMemo(
    () =>
      servicesData.problemCategories.find((p) => p.id === activeProblemId) ??
      servicesData.problemCategories[0],
    [activeProblemId]
  );

  const currentDistrict = useMemo(
    () => districtsData.districts.find((d) => d.id === journey.districtId) ?? null,
    [journey.districtId]
  );

  const problemState = savedStore[activeProblemId] || {
    checked: {},
    customItems: [],
    notes: '',
    updatedAt: null,
  };

  // Persist to browser localStorage only
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedStore));
    } catch {
      // Ignore storage quota / privacy mode errors gracefully
    }
  }, [savedStore]);

  const updateProblemState = (updater) => {
    setSavedStore((prev) => {
      const existing = prev[activeProblemId] || {
        checked: {},
        customItems: [],
        notes: '',
        updatedAt: null,
      };
      return {
        ...prev,
        [activeProblemId]: {
          ...updater(existing),
          updatedAt: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      };
    });
  };

  const toggleItem = (key) => {
    updateProblemState((st) => ({
      ...st,
      checked: { ...st.checked, [key]: !st.checked[key] },
    }));
  };

  const handleAddCustom = (e) => {
    e.preventDefault();
    const text = customInput.trim();
    if (!text) return;
    const id = `custom-${Date.now()}`;
    updateProblemState((st) => ({
      ...st,
      customItems: [...st.customItems, { id, text }],
    }));
    setCustomInput('');
  };

  const handleRemoveCustom = (id) => {
    updateProblemState((st) => {
      const nextChecked = { ...st.checked };
      delete nextChecked[id];
      return {
        ...st,
        checked: nextChecked,
        customItems: st.customItems.filter((c) => c.id !== id),
      };
    });
  };

  const handleSaveNotice = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedStore));
      const tStr = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      setSavedToast(
        isHi ? `आपके ब्राउज़र में सहेजा गया (${tStr})` : `Saved locally in this browser (${tStr})`
      );
      window.setTimeout(() => setSavedToast(''), 3000);
    } catch {
      setSavedToast(
        isHi ? 'ब्राउज़र स्टोरेज उपलब्ध नहीं है।' : 'Browser storage is unavailable.'
      );
    }
  };

  const handleClearAll = () => {
    setSavedStore({});
    setFallbackCat('maintenance');
    setJourney((prev) => ({ ...prev, problemId: 'maintenance' }));
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(ACTIVE_CAT_KEY);
    } catch {
      // Ignore
    }
    setConfirmClear(false);
    setSavedToast(isHi ? 'सहेजा गया डेटा हटा दिया गया।' : 'All locally saved data cleared.');
    window.setTimeout(() => setSavedToast(''), 3000);
  };

  const totalItems =
    selectedProblem.documents.length + problemState.customItems.length;
  const checkedCount =
    selectedProblem.documents.filter((_, i) => problemState.checked[`base-${i}`]).length +
    problemState.customItems.filter((c) => problemState.checked[c.id]).length;
  const pct = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;

  return (
    <div>
      <PageHeaderBanner
        lang={lang}
        eyebrow={isHi ? 'सेवा 03 · निजी स्थानीय चेकलिस्ट' : 'Service 03 · Private Local Checklist'}
        title={isHi ? 'अपने दस्तावेज़ तैयार करें' : 'Prepare Your Documents'}
        description={
          isHi
            ? 'समस्या की श्रेणी चुनें, दस्तावेज़ों को टिक करें, कस्टम आइटम व निजी नोट जोड़ें और प्रिंट करें। कोई दस्तावेज़ अपलोड नहीं होता — सब कुछ केवल आपके ब्राउज़र में रहता है।'
            : 'Choose a problem category, check off items, add custom documents and private notes, and print your checklist. Nothing is uploaded — all data stays strictly in your browser.'
        }
      />

      <JourneyBar currentRoute="documents" lang={lang} onNavigate={onNavigate} />

      <div className="bg-[#F7F5F0] py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 print-container">
          {/* Print-only title header */}
          <div className="hidden print-only mb-6 pb-4 border-b-2 border-[#173B66]">
            <p className="text-2xl font-bold text-[#173B66]">
              NyayaPath — {isHi ? 'दस्तावेज़ तैयारी चेकलिस्ट' : 'Document Preparation Checklist'}
            </p>
            <p className="text-sm text-[#4A5968] mt-1">
              {isHi ? selectedProblem.labelHi : selectedProblem.label}
              {currentDistrict
                ? ` · ${isHi ? currentDistrict.nameHi : currentDistrict.name}`
                : ''}
            </p>
            <p className="text-xs mt-1 text-[#4A5968]">
              {isHi
                ? 'नोट: दस्तावेज़ आवश्यकताएँ बदल सकती हैं। कृपया संबंधित विधिक सेवा प्राधिकरण से पुष्टि करें।'
                : 'Note: Document requirements vary by matter. Confirm exact requirements directly with the relevant Legal Services Authority.'}
            </p>
          </div>

          {/* Privacy notice */}
          <div className="mb-6 p-4 rounded-md bg-[#EBF4F3] border border-[#BDD9D6] flex items-start gap-3 text-sm text-[#1F2933] no-print">
            <ShieldCheck className="w-5 h-5 text-[#1F6562] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong className="text-[#1F6562]">
                {isHi ? 'गोपनीयता-प्रथम (केवल स्थानीय स्टोरेज): ' : 'Privacy-first (localStorage only): '}
              </strong>
              <span>
                {isHi
                  ? 'यह चेकलिस्ट और आपके निजी नोट्स किसी सर्वर पर नहीं भेजे जाते। इस वेबसाइट पर कोई दस्तावेज़ अपलोड न करें।'
                  : 'This checklist and your private notes are saved only in this browser. Do not upload private documents here.'}
              </span>
            </div>
          </div>

          {/* Category switcher + toolbar */}
          <div className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-8 space-y-6 print-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E6E1D7] no-print">
              <div className="flex-1 max-w-md">
                <label
                  htmlFor="doc-problem-select"
                  className="block text-sm font-bold text-[#173B66] mb-2"
                >
                  {isHi ? 'समस्या की श्रेणी चुनें' : 'Select problem category'}
                </label>
                <select
                  id="doc-problem-select"
                  value={activeProblemId}
                  onChange={(e) => {
                    const next = e.target.value;
                    setFallbackCat(next);
                    setJourney((prev) => ({ ...prev, problemId: next }));
                  }}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-md border-[1.5px] border-[#C7C0B2] bg-white text-[#1F2933] text-[0.9375rem] font-medium focus:border-[#173B66]"
                >
                  {servicesData.problemCategories.map((p) => (
                    <option key={p.id} value={p.id}>
                      {isHi ? p.labelHi : p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSaveNotice}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-[#173B66] text-white text-sm font-semibold hover:bg-[#122F52] transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'स्थानीय सहेजें' : 'Save locally'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-white border border-[#173B66]/40 text-[#173B66] text-sm font-semibold hover:bg-[#F7F5F0] transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'प्रिंट करें' : 'Print'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md border border-[#E2B7B2] text-[#8A2C22] bg-[#FCF4F3] text-sm font-semibold hover:bg-[#F8E7E5] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'डेटा साफ़ करें' : 'Clear saved data'}</span>
                </button>
              </div>
            </div>

            {/* Inline clear confirmation */}
            {confirmClear && (
              <div className="p-4 rounded-md bg-[#FCF4F3] border border-[#E2B7B2] flex flex-wrap items-center justify-between gap-3 no-print">
                <p className="text-sm font-medium text-[#6F2119]">
                  {isHi
                    ? 'क्या आप सभी सहेजी गई चेकलिस्ट और नोट्स हटाना चाहते हैं?'
                    : 'Clear all saved checklist items and private notes from this browser?'}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="px-3.5 py-1.5 rounded-md bg-[#8A2C22] text-white text-xs font-bold cursor-pointer"
                  >
                    {isHi ? 'हाँ, साफ़ करें' : 'Yes, clear all'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-3.5 py-1.5 rounded-md bg-white border border-[#CFC8BA] text-[#1F2933] text-xs font-semibold cursor-pointer"
                  >
                    {isHi ? 'रद्द करें' : 'Cancel'}
                  </button>
                </div>
              </div>
            )}

            {savedToast && (
              <p
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6562] no-print"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>{savedToast}</span>
              </p>
            )}

            {/* Progress bar */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-2 text-sm">
                <h2 className="font-bold text-[#173B66]">
                  {isHi ? selectedProblem.labelHi : selectedProblem.label}
                </h2>
                <span className="font-semibold text-[#1F6562] tabular-nums">
                  {checkedCount} / {totalItems} {isHi ? 'तैयार' : 'ready'} ({pct}%)
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#ECE8DF] overflow-hidden no-print">
                <div
                  className="h-full bg-[#287C78] transition-all duration-200"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            {/* Checklist items */}
            <ul className="space-y-2.5">
              {selectedProblem.documents.map((doc, idx) => {
                const key = `base-${idx}`;
                const checked = Boolean(problemState.checked[key]);
                return (
                  <li key={key}>
                    <label
                      className={`flex items-start gap-3 p-3.5 rounded-md border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#EBF4F3] border-[#BDD9D6]'
                          : 'bg-[#FAF9F6] border-[#E3DDD1] hover:border-[#173B66]/45'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(key)}
                        className="mt-1 w-4 h-4 accent-[#287C78] shrink-0 cursor-pointer"
                      />
                      <span
                        className={`text-[0.9375rem] leading-relaxed ${
                          checked ? 'line-through text-[#4A5968]' : 'text-[#1F2933]'
                        }`}
                      >
                        {isHi ? doc.hi : doc.en}
                      </span>
                    </label>
                  </li>
                );
              })}

              {problemState.customItems.map((c) => {
                const checked = Boolean(problemState.checked[c.id]);
                return (
                  <li key={c.id} className="flex items-stretch gap-2">
                    <label
                      className={`flex-1 flex items-start gap-3 p-3.5 rounded-md border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#EBF4F3] border-[#BDD9D6]'
                          : 'bg-white border-[#D99A32]/65'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(c.id)}
                        className="mt-1 w-4 h-4 accent-[#287C78] shrink-0 cursor-pointer"
                      />
                      <span className="flex-1 text-[0.9375rem] leading-relaxed">
                        <span
                          className={
                            checked ? 'line-through text-[#4A5968]' : 'text-[#1F2933]'
                          }
                        >
                          {c.text}
                        </span>
                        <span className="ml-2 text-[0.6875rem] font-semibold uppercase tracking-wide text-[#8F5F10] no-print">
                          {isHi ? 'कस्टम' : 'Custom'}
                        </span>
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => handleRemoveCustom(c.id)}
                      aria-label={isHi ? `हटाएँ: ${c.text}` : `Remove item: ${c.text}`}
                      className="inline-flex items-center justify-center w-11 rounded-md border border-[#E3DDD1] text-[#4A5968] hover:text-[#8A2C22] hover:bg-[#FCF4F3] cursor-pointer no-print"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Add custom item form */}
            <form
              onSubmit={handleAddCustom}
              className="pt-4 border-t border-[#EEEAE2] flex flex-col sm:flex-row gap-2.5 no-print"
            >
              <label htmlFor="custom-doc-input" className="sr-only">
                {isHi ? 'कस्टम दस्तावेज़ जोड़ें' : 'Add a custom document item'}
              </label>
              <input
                id="custom-doc-input"
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder={
                  isHi
                    ? 'अपना कोई अतिरिक्त दस्तावेज़ या प्रश्न जोड़ें...'
                    : 'Add a custom document or reminder (e.g., Bank passbook copy)...'
                }
                className="flex-1 min-h-[46px] px-3.5 py-2 rounded-md border border-[#C7C0B2] bg-white text-sm text-[#1F2933] focus:border-[#173B66]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-5 py-2 rounded-md bg-[#287C78] text-white text-sm font-semibold hover:bg-[#1F6562] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'आइटम जोड़ें' : 'Add item'}</span>
              </button>
            </form>

            {/* Private notes */}
            <div className="pt-4 border-t border-[#EEEAE2]">
              <label
                htmlFor="private-notes-area"
                className="block text-sm font-bold text-[#173B66] mb-2"
              >
                {isHi
                  ? 'निजी नोट्स (केवल इस ब्राउज़र में सहेजे जाते हैं)'
                  : 'Private notes (stored only in this browser)'}
              </label>
              <textarea
                id="private-notes-area"
                rows={4}
                value={problemState.notes}
                onChange={(e) =>
                  updateProblemState((st) => ({ ...st, notes: e.target.value }))
                }
                placeholder={
                  isHi
                    ? 'महत्वपूर्ण तिथियाँ, नाम या वे प्रश्न लिखें जो आप कार्यालय में पूछना चाहते हैं...'
                    : 'Write key dates, office timings you verified, or questions you want to ask...'
                }
                className="w-full p-3.5 rounded-md border border-[#C7C0B2] bg-[#FAF9F6] text-sm text-[#1F2933] leading-relaxed focus:bg-white focus:border-[#173B66]"
              />
              {problemState.updatedAt && (
                <p className="mt-1.5 text-xs text-[#4A5968] no-print">
                  {isHi
                    ? `अंतिम स्वतः सहेजा गया: ${problemState.updatedAt}`
                    : `Last auto-saved locally at ${problemState.updatedAt}`}
                </p>
              )}
            </div>

            {/* Official confirmation reminder */}
            <div className="p-4 rounded-md bg-[#FBF4E7] border border-[#EED29E] flex items-start gap-2.5 text-xs sm:text-sm text-[#364452] leading-relaxed">
              <Info className="w-4 h-4 text-[#8F5F10] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                {isHi
                  ? 'दस्तावेज़ संबंधी आवश्यकताएँ मामले और न्यायालय के अनुसार भिन्न हो सकती हैं। मूल कागज़ात ले जाने या आवेदन जमा करने से पहले कृपया संबंधित विधिक सेवा प्राधिकरण से पुष्टि अवश्य करें।'
                  : 'Document requirements vary depending on your matter and authority. Always confirm which originals or copies are needed directly with the relevant Legal Services Authority before visiting.'}
              </p>
            </div>
          </div>

          {/* Next step CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-3 no-print">
            <button
              type="button"
              onClick={() => onNavigate('official-help')}
              className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md bg-[#173B66] text-white font-semibold text-sm hover:bg-[#122F52] transition-colors cursor-pointer"
            >
              <span>{isHi ? 'अगला कदम: आधिकारिक सहायता प्राप्त करें' : 'Next step: Get Official Help'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('districts')}
              className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md bg-white border border-[#173B66]/35 text-[#173B66] font-semibold text-sm hover:bg-[#ECE8DF] transition-colors cursor-pointer"
            >
              <span>{isHi ? 'जिला कार्यालय वापस देखें' : 'Back to District Office'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
