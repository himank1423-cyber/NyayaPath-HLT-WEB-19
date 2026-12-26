import { useState } from 'react';
import { Phone, Copy, Check, ExternalLink } from 'lucide-react';
import { OFFICIAL_URLS } from '../data/content.js';

export function OfficialHelpSection({ t }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_URLS.helplineNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboard contexts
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
      className="bg-[#173B66] text-white py-16 sm:py-20 lg:py-22 border-t-4 border-[#D99A32]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Explanation column */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3.5">
              <span
                className="w-7 h-[3px] bg-[#D99A32] shrink-0"
                aria-hidden="true"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#F4D086]">
                {t.official.eyebrow}
              </p>
            </div>

            <h2
              id="official-help-heading"
              className="text-[1.75rem] sm:text-[2.125rem] font-bold text-white leading-[1.22] tracking-[-0.01em]"
            >
              {t.official.heading}
            </h2>

            <p className="mt-4 text-base sm:text-[1.03125rem] text-[#DCE5EF] leading-[1.7] max-w-[54ch]">
              {t.official.description}
            </p>

            {/* Official external portals */}
            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B9CBE0] mb-3.5">
                {t.official.externalHeading}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={OFFICIAL_URLS.nalsa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 p-4 rounded-md bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 transition-colors"
                >
                  <div>
                    <span className="block font-bold text-white text-[0.96875rem]">
                      {t.official.nalsaTitle}
                    </span>
                    <span className="block mt-0.5 text-xs text-[#DCE5EF]">
                      {t.official.nalsaSubtitle}
                    </span>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-[#F4D086] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">{t.official.externalNote}</span>
                </a>

                <a
                  href={OFFICIAL_URLS.mpslsa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 p-4 rounded-md bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 transition-colors"
                >
                  <div>
                    <span className="block font-bold text-white text-[0.96875rem]">
                      {t.official.mpslsaTitle}
                    </span>
                    <span className="block mt-0.5 text-xs text-[#DCE5EF]">
                      {t.official.mpslsaSubtitle}
                    </span>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-[#F4D086] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">{t.official.externalNote}</span>
                </a>
              </div>
            </div>
          </div>

          {/* NALSA 15100 focal panel */}
          <div className="lg:col-span-5">
            <div className="bg-[#F7F5F0] text-[#173B66] rounded-md p-7 sm:p-9 shadow-sm border border-[#E3DDD1]">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1F6562]">
                {t.official.helplineLabel}
              </p>

              <p className="mt-2 text-[3.25rem] sm:text-[3.75rem] font-bold leading-none tracking-[0.04em] tabular-nums text-[#173B66]">
                {OFFICIAL_URLS.helplineNumber}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={OFFICIAL_URLS.helplineTel}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-md bg-[#174B7A] text-white font-semibold text-[0.96875rem] hover:bg-[#123A60] transition-colors flex-1"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.official.callCta}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-md border-[1.5px] border-[#173B66]/35 bg-white text-[#173B66] font-semibold text-[0.9375rem] hover:bg-[#ECE8DF] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#1F6562] shrink-0" aria-hidden="true" />
                      <span className="text-[#1F6562]">{t.official.copiedCta}</span>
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

              <p className="mt-5 pt-4 border-t border-[#DDD7CB] text-[0.875rem] text-[#4A5968] leading-relaxed">
                {t.official.helplineNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
