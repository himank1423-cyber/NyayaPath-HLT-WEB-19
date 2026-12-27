import { ExternalLink, BookOpen, Scale, Landmark, Info } from 'lucide-react';
import knowledgeData from '../data/knowledge.json';
import { PageHeaderBanner } from '../components/PageHeaderBanner.jsx';
import { VerificationBadge } from '../components/VerificationBadge.jsx';

export function KnowledgePage({ lang, onNavigate }) {
  const isHi = lang === 'hi';

  return (
    <div>
      <PageHeaderBanner
        lang={lang}
        eyebrow={isHi ? 'अपने अधिकार जानें' : 'Know Your Rights'}
        title={
          isHi
            ? 'आपके अधिकार — आसान शब्दों में'
            : 'Your Basic Legal Rights, Explained Simply'
        }
        description={
          isHi
            ? 'संविधान के मुख्य अनुच्छेद (14, 22(1), 39A) और मुफ़्त कानूनी मदद के कानून (धारा 12 और 13) को सरल भाषा में पढ़ें।'
            : 'Simple summaries of Constitution Articles 14, 22(1), and 39A, plus the free legal-help law (Sections 12 and 13), with official links.'
        }
      />

      <div className="bg-[var(--np-bg)] py-10 sm:py-14 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Transparent source note about user's book PDF */}
          <div className="p-4 rounded-2xl bg-white border border-[var(--np-border)] border-l-4 border-l-[var(--np-accent)] flex items-start gap-3 text-sm text-[var(--np-ink)]">
            <Info className="w-5 h-5 text-[var(--np-accent-ink)] shrink-0 mt-0.5" aria-hidden="true" />
            <p>{isHi ? knowledgeData.bookNote.hi : knowledgeData.bookNote.en}</p>
          </div>

          {/* Constitution section */}
          <section aria-labelledby="constitution-heading">
            <div className="flex items-center gap-2.5 mb-5">
              <BookOpen className="w-5 h-5 text-[var(--np-primary-deep)]" aria-hidden="true" />
              <h2
                id="constitution-heading"
                className="text-2xl font-bold text-[var(--np-primary-deep)]"
              >
                {isHi
                  ? 'भारत का संविधान — आपके 3 मुख्य अधिकार'
                  : 'Constitution of India — 3 Key Rights'}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {knowledgeData.constitution.map((art) => (
                <article
                  key={art.id}
                  className="bg-white rounded-2xl border border-[var(--np-border)] border-t-4 border-t-[var(--np-primary)] shadow-[0_12px_28px_-20px_rgba(23,59,67,0.16)] p-6 flex flex-col transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--np-primary)] bg-[var(--np-primary-soft)] px-2.5 py-1 rounded">
                      {art.code}
                    </span>
                    <VerificationBadge status={art.verificationStatus} lang={lang} />
                  </div>

                  <h3 className="text-lg font-bold text-[var(--np-primary-deep)]">
                    {isHi ? art.titleHi : art.title}
                  </h3>

                  <blockquote className="mt-3 pl-3 border-l-2 border-[var(--np-accent)] text-xs text-[var(--np-muted)] italic leading-relaxed">
                    “{art.officialExcerpt}”
                  </blockquote>

                  <p className="mt-4 text-sm text-[var(--np-ink)] leading-relaxed flex-1">
                    {isHi ? art.plainExplanationHi : art.plainExplanation}
                  </p>

                  <p className="mt-3 text-xs text-[var(--np-teal)] bg-[var(--np-teal-soft)] p-3 rounded leading-relaxed">
                    <strong className="block mb-0.5">
                      {isHi ? 'यह क्यों महत्वपूर्ण है:' : 'Why it matters:'}
                    </strong>
                    {isHi ? art.whyItMattersHi : art.whyItMatters}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[var(--np-bg-soft)] text-xs text-[var(--np-muted)] space-y-1">
                    <a
                      href={art.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--np-primary)] hover:underline"
                    >
                      <span>{art.sourceName}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                    <p>
                      {isHi
                        ? `अंतिम जांच: ${art.lastCheckedDate}`
                        : `Last checked: ${art.lastCheckedDate}`}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Legal Services Authorities Act, 1987 */}
          <section aria-labelledby="statute-heading">
            <div className="flex items-center gap-2.5 mb-5">
              <Scale className="w-5 h-5 text-[var(--np-teal)]" aria-hidden="true" />
              <h2
                id="statute-heading"
                className="text-2xl font-bold text-[var(--np-primary-deep)]"
              >
                {isHi
                  ? 'मुफ़्त कानूनी मदद का कानून (1987 अधिनियम)'
                  : 'The Free Legal Help Law (1987 Act)'}
              </h2>
            </div>

            <div className="space-y-6">
              {knowledgeData.statutes.map((st) => (
                <article
                  key={st.id}
                  className="bg-white rounded-2xl border border-[var(--np-border)] border-t-4 border-t-[var(--np-accent)] shadow-[0_12px_28px_-20px_rgba(23,59,67,0.16)] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--np-teal)]">
                        {st.code}
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-[var(--np-primary-deep)]">
                        {isHi ? st.titleHi : st.title}
                      </h3>
                    </div>
                    <VerificationBadge status={st.verificationStatus} lang={lang} />
                  </div>

                  <p className="mt-3 text-[0.96875rem] text-[var(--np-ink)] leading-relaxed max-w-[75ch]">
                    {isHi ? st.summaryHi : st.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {st.clauses.map((c) => (
                      <li
                        key={c.clause}
                        className="p-3.5 rounded-md bg-[var(--np-bg)] border border-[var(--np-border)] text-sm flex items-start gap-2.5"
                      >
                        <span className="font-bold text-[var(--np-primary-deep)] shrink-0 bg-[var(--np-primary-soft)] px-2 py-0.5 rounded text-xs">
                          {c.clause}
                        </span>
                        <span className="text-[var(--np-ink)] leading-relaxed">
                          {isHi ? c.textHi : c.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-[var(--np-bg-soft)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--np-muted)]">
                    <a
                      href={st.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--np-primary)] hover:underline"
                    >
                      <span>{st.sourceName}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <span>
                      {isHi
                        ? `अंतिम जांच: ${st.lastCheckedDate}`
                        : `Last checked: ${st.lastCheckedDate}`}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Institutions */}
          <section aria-labelledby="institutions-heading">
            <div className="flex items-center gap-2.5 mb-5">
              <Landmark className="w-5 h-5 text-[var(--np-accent)]" aria-hidden="true" />
              <h2
                id="institutions-heading"
                className="text-2xl font-bold text-[var(--np-primary-deep)]"
              >
                {isHi
                  ? 'मुफ़्त कानूनी मदद देने वाले सरकारी दफ़्तर'
                  : 'Official Offices That Give Free Legal Help'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {knowledgeData.institutions.map((inst) => (
                <article
                  key={inst.id}
                  className="bg-white rounded-2xl border border-[var(--np-border)] shadow-[0_12px_28px_-20px_rgba(23,59,67,0.14)] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="text-lg font-bold text-[var(--np-primary-deep)]">
                        {isHi ? inst.nameHi : inst.name}
                      </h3>
                      <VerificationBadge status={inst.verificationStatus} lang={lang} />
                    </div>
                    <p className="text-sm text-[var(--np-ink)] leading-relaxed">
                      {isHi ? inst.roleHi : inst.role}
                    </p>
                    {inst.contact && (
                      <p className="mt-3 text-xs font-medium text-[var(--np-primary)] bg-[var(--np-bg)] p-2.5 rounded">
                        {inst.contact}
                      </p>
                    )}
                  </div>
                  <div className="mt-5 pt-4 border-t border-[var(--np-bg-soft)] flex flex-wrap gap-3 text-xs sm:text-sm">
                    <a
                      href={inst.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--np-primary)] hover:underline"
                    >
                      <span>{isHi ? 'आधिकारिक वेबसाइट' : 'Official Website'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={inst.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--np-teal)] hover:underline"
                    >
                      <span>{inst.secondaryLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Back to action */}
          <div className="bg-white rounded-2xl border border-[var(--np-border)] shadow-[0_12px_28px_-20px_rgba(23,59,67,0.14)] p-6 sm:p-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-bold text-[var(--np-primary-deep)]">
                {isHi
                  ? 'अब अपना अगला कदम चुनें'
                  : 'Ready to find your next step?'}
              </h2>
              <p className="text-sm text-[var(--np-muted)] mt-0.5">
                {isHi
                  ? 'जांचें कि आपको मुफ़्त मदद मिल सकती है या अपने जिले का दफ़्तर खोजें।'
                  : 'Check if you may qualify or search all 55 MP districts.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('eligibility')}
                className="btn-shine min-h-[44px] px-5 py-2 rounded-full bg-[var(--np-primary)] text-white text-sm font-semibold hover:bg-[var(--np-primary-hover)] cursor-pointer"
              >
                {isHi ? 'मुफ़्त मदद जांचें' : 'Check Free Help'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('districts')}
                className="min-h-[44px] px-5 py-2 rounded-full bg-[var(--np-bg)] border border-[var(--np-primary)]/35 text-[var(--np-primary)] text-sm font-semibold hover:bg-[var(--np-bg-soft)] cursor-pointer"
              >
                {isHi ? 'जिला दफ़्तर खोजें' : 'Find Your District Office'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
