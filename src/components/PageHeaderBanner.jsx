import { ArrowLeft } from 'lucide-react';

export function PageHeaderBanner({ eyebrow, title, description, lang, backLabel }) {
  return (
    <section className="relative overflow-hidden hero-canvas border-b border-[var(--np-border)] no-print">
      <div
        aria-hidden="true"
        className="blob-drift-1 pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full opacity-35 blur-3xl"
        style={{ backgroundColor: 'var(--np-blob-2)' }}
      />
      <div
        aria-hidden="true"
        className="blob-drift-2 pointer-events-none absolute -bottom-24 left-10 w-64 h-64 rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: 'var(--np-blob-1)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-4">
          <a
            href="#/"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--np-primary)] hover:text-[var(--np-primary-hover)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            <span>{backLabel ?? (lang === 'hi' ? 'मुख्य पृष्ठ पर वापस जाएँ' : 'Back to Home')}</span>
          </a>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-[var(--np-border)] text-xs font-bold uppercase tracking-wide text-[var(--np-primary)] mb-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--np-accent)]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="text-[1.95rem] sm:text-[2.5rem] font-extrabold leading-[1.16] tracking-[-0.02em] text-[var(--np-ink)]">
            {title}
          </h1>
          {description && (
            <p className="mt-3.5 text-base sm:text-[1.0625rem] text-[var(--np-muted)] leading-[1.65] max-w-[62ch]">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
