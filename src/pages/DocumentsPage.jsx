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
        eyebrow={isHi ? 'कदम 03 · निजी कागज़ों की सूची' : 'Step 03 · Your Private Checklist'}
        title={isHi ? 'कौन-से कागज़ साथ ले जाएँ' : 'Documents You May Need'}
        description={
          isHi
            ? 'अपनी समस्या चुनें, तैयार कागज़ों पर टिक करें, अपने नोट लिखें और प्रिंट करें। कोई भी कागज़ ऑनलाइन अपलोड नहीं होता।'
            : 'Pick your problem, tick off papers as you collect them, add notes, and print your list. Nothing is uploaded — everything stays only on your device.'
        }
      />

      <JourneyBar currentRoute="documents" lang={lang} onNavigate={onNavigate} />

      <div className="bg-[var(--np-bg)] py-10 sm:py-14 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 print-container">
          {/* Print-only title header */}
          <div className="hidden print-only mb-6 pb-4 border-b-2 border-[var(--np-primary-deep)]">
            <p className="text-2xl font-bold text-[var(--np-primary-deep)]">
              NyayaPath — {isHi ? 'दस्तावेज़ तैयारी चेकलिस्ट' : 'Document Preparation Checklist'}
            </p>
            <p className="text-sm text-[var(--np-muted)] mt-1">
              {isHi ? selectedProblem.labelHi : selectedProblem.label}
              {currentDistrict
                ? ` · ${isHi ? currentDistrict.nameHi : currentDistrict.name}`
                : ''}
            </p>
            <p className="text-xs mt-1 text-[var(--np-muted)]">
              {isHi
                ? 'नोट: दस्तावेज़ आवश्यकताएँ बदल सकती हैं। कृपया संबंधित विधिक सेवा प्राधिकरण से पुष्टि करें।'
                : 'Note: Document requirements vary by matter. Confirm exact requirements directly with the relevant Legal Services Authority.'}
            </p>
          </div>

          {/* Privacy notice */}
          <div className="mb-6 p-4 rounded-2xl bg-[var(--np-bg-soft)]/80 border border-[var(--np-border)] flex items-start gap-3 text-sm text-[var(--np-ink)] no-print">
            <ShieldCheck className="w-5 h-5 text-[var(--np-teal)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong className="text-[var(--np-teal)]">
                {isHi ? 'आपकी गोपनीयता सुरक्षित है: ' : 'Your privacy is safe: '}
              </strong>
              <span>
                {isHi
                  ? 'यह सूची और आपके नोट्स केवल आपके फ़ोन या कंप्यूटर में सेव होते हैं। यहाँ कोई भी कागज़ अपलोड न करें।'
                  : 'This list and your notes stay only on your own phone or computer. Do not upload any personal papers here.'}
              </span>
            </div>
          </div>

          {/* Category switcher + toolbar */}
          <div className="bg-white rounded-2xl border border-[var(--np-border)] shadow-[0_12px_32px_-20px_rgba(23,59,67,0.16)] p-6 sm:p-8 space-y-6 print-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--np-border)] no-print">
              <div className="flex-1 max-w-md">
                <label
                  htmlFor="doc-problem-select"
                  className="block text-sm font-bold text-[var(--np-primary-deep)] mb-2"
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
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border-[1.5px] border-[var(--np-border)] bg-white text-[var(--np-ink)] text-[0.9375rem] font-medium focus:border-[var(--np-primary)] transition-colors"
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
                  className="btn-shine inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full bg-[var(--np-primary)] text-white text-sm font-semibold hover:bg-[var(--np-primary-hover)] transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'इस डिवाइस पर सेव करें' : 'Save on this device'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full bg-white border border-[var(--np-primary)]/35 text-[var(--np-primary)] text-sm font-semibold hover:bg-[var(--np-bg-soft)]/50 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'प्रिंट करें' : 'Print list'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border border-[#F2C6C2] text-[#A1261B] bg-[#FEF4F3] text-sm font-semibold hover:bg-[#FDE9E7] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'सब मिटाएँ' : 'Clear list'}</span>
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
                    className="px-3.5 py-1.5 rounded-md bg-white border border-[var(--np-border)] text-[var(--np-ink)] text-xs font-semibold cursor-pointer"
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
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--np-teal)] no-print"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>{savedToast}</span>
              </p>
            )}

            {/* Progress bar */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-2 text-sm">
                <h2 className="font-bold text-[var(--np-primary-deep)]">
                  {isHi ? selectedProblem.labelHi : selectedProblem.label}
                </h2>
                <span className="font-semibold text-[var(--np-teal)] tabular-nums">
                  {checkedCount} / {totalItems} {isHi ? 'तैयार' : 'ready'} ({pct}%)
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[var(--np-bg-soft)] overflow-hidden no-print">
                <div
                  className="h-full bg-[var(--np-primary)] transition-all duration-300 rounded-full"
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
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[var(--np-teal-soft)] border-[var(--np-border)]'
                          : 'bg-[var(--np-bg)] border-[var(--np-border)] hover:border-[var(--np-primary)]/45'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(key)}
                        className="mt-1 w-4 h-4 accent-[var(--np-teal)] shrink-0 cursor-pointer"
                      />
                      <span
                        className={`text-[0.9375rem] leading-relaxed ${
                          checked ? 'line-through text-[var(--np-muted)]' : 'text-[var(--np-ink)]'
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
                          ? 'bg-[var(--np-teal-soft)] border-[var(--np-border)]'
                          : 'bg-white border-[var(--np-accent)]/65'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(c.id)}
                        className="mt-1 w-4 h-4 accent-[var(--np-teal)] shrink-0 cursor-pointer"
                      />
                      <span className="flex-1 text-[0.9375rem] leading-relaxed">
                        <span
                          className={
                            checked ? 'line-through text-[var(--np-muted)]' : 'text-[var(--np-ink)]'
                          }
                        >
                          {c.text}
                        </span>
                        <span className="ml-2 text-[0.6875rem] font-semibold uppercase tracking-wide text-[var(--np-accent-ink)] no-print">
                          {isHi ? 'कस्टम' : 'Custom'}
                        </span>
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => handleRemoveCustom(c.id)}
                      aria-label={isHi ? `हटाएँ: ${c.text}` : `Remove item: ${c.text}`}
                      className="inline-flex items-center justify-center w-11 rounded-md border border-[var(--np-border)] text-[var(--np-muted)] hover:text-[#8A2C22] hover:bg-[#FCF4F3] cursor-pointer no-print"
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
              className="pt-4 border-t border-[var(--np-bg-soft)] flex flex-col sm:flex-row gap-2.5 no-print"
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
                className="flex-1 min-h-[46px] px-3.5 py-2 rounded-xl border-[1.5px] border-[var(--np-border)] bg-white text-sm text-[var(--np-ink)] focus:border-[var(--np-primary)] transition-colors"
              />
              <button
                type="submit"
                className="btn-shine inline-flex items-center justify-center gap-1.5 min-h-[46px] px-6 py-2 rounded-full bg-[var(--np-primary)] text-white text-sm font-semibold hover:bg-[var(--np-primary-hover)] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'आइटम जोड़ें' : 'Add item'}</span>
              </button>
            </form>

            {/* Private notes */}
            <div className="pt-4 border-t border-[var(--np-bg-soft)]">
              <label
                htmlFor="private-notes-area"
                className="block text-sm font-bold text-[var(--np-primary-deep)] mb-2"
              >
                {isHi
                  ? 'आपके निजी नोट्स (सिर्फ़ आपके फ़ोन/कंप्यूटर में सेव रहते हैं)'
                  : 'Your private notes (kept only on this device)'}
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
                    ? 'ज़रूरी तारीखें, नाम या दफ़्तर में पूछे जाने वाले सवाल लिखें...'
                    : 'Write important dates, names, or questions to ask at the office...'
                }
                className="w-full p-3.5 rounded-xl border-[1.5px] border-[var(--np-border)] bg-[var(--np-bg)] text-sm text-[var(--np-ink)] leading-relaxed focus:bg-white focus:border-[var(--np-primary)] transition-colors"
              />
              {problemState.updatedAt && (
                <p className="mt-1.5 text-xs text-[var(--np-muted)] no-print">
                  {isHi
                    ? `अंतिम स्वतः सहेजा गया: ${problemState.updatedAt}`
                    : `Last auto-saved locally at ${problemState.updatedAt}`}
                </p>
              )}
            </div>

            {/* Official confirmation reminder */}
            <div className="p-4 rounded-xl bg-[var(--np-accent-soft)] border border-[var(--np-accent)]/40 border-l-4 border-l-[var(--np-accent)] flex items-start gap-2.5 text-xs sm:text-sm text-[var(--np-ink)] leading-relaxed">
              <Info className="w-4 h-4 text-[var(--np-accent-ink)] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                {isHi
                  ? 'हर मामले में कागज़ अलग हो सकते हैं। दफ़्तर जाने से पहले फ़ोन करके पक्का पूछ लें कि कौन-से असली कागज़ या कॉपी लानी है।'
                  : 'Every case is slightly different. Call the official office before visiting to confirm which original papers or copies you should bring.'}
              </p>
            </div>
          </div>

          {/* Next step CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-3 no-print">
            <button
              type="button"
              onClick={() => onNavigate('official-help')}
              className="btn-shine inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-[var(--np-primary)] text-white font-semibold text-sm hover:bg-[var(--np-primary-hover)] transition-colors cursor-pointer"
            >
              <span>{isHi ? 'अगला कदम: आधिकारिक सहायता प्राप्त करें' : 'Next step: Get Official Help'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('districts')}
              className="inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-white border border-[var(--np-primary)]/35 text-[var(--np-primary)] font-semibold text-sm hover:bg-[var(--np-bg-soft)]/50 transition-colors cursor-pointer"
            >
              <span>{isHi ? 'जिला कार्यालय वापस देखें' : 'Back to District Office'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
