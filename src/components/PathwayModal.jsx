import { useEffect, useRef } from 'react';
import { X, Phone, ExternalLink, Info } from 'lucide-react';
import { OFFICIAL_URLS } from '../data/content.js';

export function PathwayModal({ item, t, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!item) return;

    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--np-primary-deep)]/70"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pathway-modal-title"
        className="w-full max-w-xl bg-white rounded-md border border-[var(--np-border)] shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div className="h-1.5 bg-[var(--np-accent)] w-full shrink-0" aria-hidden="true" />

        <div className="p-6 sm:p-8 overflow-y-auto">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--np-teal)]">
                {item.modalBadge}
              </p>
              <h3
                id="pathway-modal-title"
                className="mt-1.5 text-[1.5rem] font-bold text-[var(--np-primary-deep)] leading-snug"
              >
                {item.modalHeading}
              </h3>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t.modal.close}
              className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[var(--np-border)] text-[var(--np-ink)] hover:bg-[var(--np-bg)] hover:text-[var(--np-primary-deep)] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-4 text-[0.96875rem] text-[var(--np-ink)] leading-[1.65]">
            {item.modalIntro}
          </p>

          <ul className="mt-5 space-y-3 border-t border-[var(--np-border)] pt-5">
            {item.modalPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-[0.9375rem] text-[var(--np-ink)] leading-[1.6]"
              >
                <span
                  className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[var(--np-primary-soft)] text-[var(--np-primary-deep)] text-xs font-bold tabular-nums shrink-0"
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-start gap-2.5 p-4 rounded-md bg-[var(--np-bg)] border border-[var(--np-border)] text-[0.875rem] text-[var(--np-muted)] leading-relaxed">
            <Info
              className="w-4 h-4 text-[var(--np-primary-deep)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p>{item.modalFootnote}</p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={OFFICIAL_URLS.helplineTel}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md bg-[var(--np-primary-deep)] text-white text-sm font-semibold hover:bg-[var(--np-primary-hover)] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{t.modal.callHelpline}</span>
            </a>

            <a
              href={item.id === 'districts' ? OFFICIAL_URLS.mpslsa : OFFICIAL_URLS.nalsa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md border border-[var(--np-primary-deep)]/35 text-[var(--np-primary-deep)] text-sm font-semibold hover:bg-[var(--np-bg)] transition-colors"
            >
              <span>
                {item.id === 'districts' ? t.modal.visitMpslsa : t.modal.visitNalsa}
              </span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center min-h-[46px] px-4 py-2.5 text-sm font-semibold text-[var(--np-muted)] hover:text-[var(--np-primary-deep)] sm:ml-auto cursor-pointer"
            >
              {t.modal.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
