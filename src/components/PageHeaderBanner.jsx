import { ArrowLeft } from 'lucide-react';

export function PageHeaderBanner({ eyebrow, title, description, lang, backLabel }) {
  return (
    <section className="bg-[#173B66] text-white border-b-4 border-[#D99A32] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-4">
          <a
            href="#/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#DCE5EF] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{backLabel ?? (lang === 'hi' ? 'मुख्य पृष्ठ पर वापस जाएँ' : 'Back to Home')}</span>
          </a>
        </nav>

        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-7 h-[3px] bg-[#D99A32] shrink-0" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#F4D086]">
              {eyebrow}
            </p>
          </div>
          <h1 className="text-[1.875rem] sm:text-[2.375rem] font-bold leading-[1.2] tracking-[-0.01em] text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-3.5 text-base sm:text-[1.0625rem] text-[#E6EEF6] leading-[1.65] max-w-[62ch]">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
