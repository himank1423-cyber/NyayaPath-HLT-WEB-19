import { useState, useRef, useEffect } from 'react';
import { Palette, Check, Sparkles, X } from 'lucide-react';
import { THEMES } from '../data/themes.js';

export function ThemePicker({ themeId, onChangeTheme, lang }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const isHi = lang === 'hi';
  const active = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={panelRef} className="fixed bottom-5 right-5 z-50 no-print">
      {open && (
        <div
          role="dialog"
          aria-label={isHi ? 'रंग थीम चुनें' : 'Choose color theme'}
          className="theme-popover mb-3 w-[290px] sm:w-[310px] rounded-2xl bg-white/95 backdrop-blur-md border border-[var(--np-border)] shadow-[0_20px_50px_-15px_rgba(19,46,99,0.22)] p-4"
        >
          <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--np-border)]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[var(--np-primary)]" aria-hidden="true" />
              <h3 className="text-sm font-bold text-[var(--np-ink)]">
                {isHi ? 'रंग थीम बदलें' : 'Color Theme'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isHi ? 'बंद करें' : 'Close'}
              className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[var(--np-muted)] hover:bg-[var(--np-bg-soft)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-[290px] overflow-y-auto pr-1 space-y-1.5 theme-scroll">
            {THEMES.map((theme, idx) => {
              const isSelected = theme.id === themeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onChangeTheme(theme.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--np-primary-soft)] ring-1.5 ring-[var(--np-primary)]'
                      : 'hover:bg-[var(--np-bg-soft)]'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--np-ink)] truncate">
                      <span className="opacity-55 tabular-nums">{idx + 1}.</span>
                      <span className="truncate">{isHi ? theme.nameHi : theme.name}</span>
                      {theme.pick && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[var(--np-accent-soft)] text-[var(--np-accent-ink)] font-bold shrink-0">
                          ★
                        </span>
                      )}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {theme.swatches.slice(0, 3).map((hex, sIdx) => (
                      <span
                        key={sIdx}
                        className="w-3.5 h-3.5 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                    ))}
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 ml-1 text-[var(--np-primary)]" strokeWidth={2.8} aria-hidden="true" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={isHi ? 'रंग थीम खोलें' : 'Switch color theme'}
        className="group ml-auto inline-flex items-center gap-2.5 h-11 px-4 rounded-full bg-white/95 backdrop-blur-md border border-[var(--np-border)] shadow-[0_10px_28px_-8px_rgba(19,46,99,0.22)] hover:shadow-[0_14px_34px_-8px_rgba(19,46,99,0.28)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
      >
        <span className="flex items-center -space-x-1">
          {active.swatches.slice(0, 3).map((hex, i) => (
            <span
              key={i}
              className="w-3.5 h-3.5 rounded-full ring-2 ring-white transition-transform duration-200 group-hover:scale-110"
              style={{ backgroundColor: hex }}
              aria-hidden="true"
            />
          ))}
        </span>
        <span className="text-xs font-bold text-[var(--np-ink)] hidden sm:inline">
          {isHi ? 'थीम' : 'Theme'}
        </span>
        <Palette className="w-3.5 h-3.5 text-[var(--np-primary)]" aria-hidden="true" />
      </button>
    </div>
  );
}
