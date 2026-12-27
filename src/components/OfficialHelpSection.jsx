import { useState } from 'react';
import { Phone, Copy, Check, ExternalLink } from 'lucide-react';
import { OFFICIAL_URLS } from '../data/content.js';
import { Reveal } from './Reveal.jsx';

export function OfficialHelpSection({ t }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_URLS.helplineNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = OFFICIAL_URLS.helplineNumber;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2600);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section
      id="official-help"
      aria-labelledby="official-help-heading"
      className="relative overflow-hidden bg-[var(--np-primary-deep)] text-white py-16 sm:py-22 border-t-4 border-[var(--np-accent)]"
    >
      {/* Subtle decorative glowing orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: 'var(--np-blob-1)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: 'var(--np-blob-2)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Explanation column */}
          <Reveal direction="left" className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/12 text-white/95 text-xs font-bold tracking-wide uppercase mb-4 ring-1 ring-white/20">
              <span className="w-2 h-2 rounded-full bg-[var(--np-accent)]" aria-hidden="true" />
              <span>{t.official.eyebrow}</span>
            </div>

            <h2
              id="official-help-heading"
              className="text-[1.75rem] sm:text-[2.25rem] font-extrabold text-white leading-[1.18] tracking-[-0.02em]"
            >
              {t.official.heading}
            </h2>

            <p className="mt-4 text-base sm:text-[1.03125rem] text-white/80 leading-[1.7] max-w-[54ch]">
              {t.official.description}
            </p>

            {/* Official external portals */}
            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-white/65 mb-3.5">
                {t.official.externalHeading}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={OFFICIAL_URLS.nalsa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 p-4 rounded-2xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <span className="block font-bold text-white text-[0.98rem]">
                      {t.official.nalsaTitle}
                    </span>
                    <span className="block mt-0.5 text-xs text-white/75">
                      {t.official.nalsaSubtitle}
                    </span>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-white/85 shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">{t.official.externalNote}</span>
                </a>

                <a
                  href={OFFICIAL_URLS.mpslsa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 p-4 rounded-2xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <span className="block font-bold text-white text-[0.98rem]">
                      {t.official.mpslsaTitle}
                    </span>
                    <span className="block mt-0.5 text-xs text-white/75">
                      {t.official.mpslsaSubtitle}
                    </span>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-white/85 shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">{t.official.externalNote}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* NALSA 15100 focal card */}
          <Reveal direction="scale" delay={120} className="lg:col-span-5">
            <div className="bg-white text-[var(--np-ink)] rounded-3xl p-7 sm:p-9 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.38)] border border-white/80">
              <div className="flex items-center gap-3">
                <span className="pulse-ring inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--np-primary-soft)] text-[var(--np-primary)] shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <p className="text-xs font-bold uppercase tracking-[0.09em] text-[var(--np-teal)]">
                  {t.official.helplineLabel}
                </p>
              </div>

              <p className="mt-4 text-[3.3rem] sm:text-[3.85rem] font-extrabold leading-none tracking-[0.03em] tabular-nums text-[var(--np-ink)]">
                {OFFICIAL_URLS.helplineNumber}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={OFFICIAL_URLS.helplineTel}
                  className="btn-shine inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-full bg-[var(--np-primary)] hover:bg-[var(--np-primary-hover)] text-white font-semibold text-[0.96rem] flex-1"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.official.callCta}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-full border border-[var(--np-border)] bg-[var(--np-bg)] text-[var(--np-ink)] font-semibold text-[0.9375rem] hover:bg-[var(--np-bg-soft)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--np-teal)] shrink-0" aria-hidden="true" />
                      <span className="text-[var(--np-teal)]">{t.official.copiedCta}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.official.copyCta}</span>
                    </>
                  )}
                </button>
              </div>

              <span className="sr-only" aria-live="polite">
                {copied ? t.official.copiedCta : ''}
              </span>

              <p className="mt-5 pt-4 border-t border-[var(--np-border)] text-[0.85rem] text-[var(--np-muted)] leading-relaxed">
                {t.official.helplineNote}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
