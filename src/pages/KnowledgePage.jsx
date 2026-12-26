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
        eyebrow={isHi ? 'विधिक जानकारी केंद्र' : 'Legal Knowledge Centre'}
        title={
          isHi
            ? 'संवैधानिक प्रावधान और विधिक सेवा अधिनियम'
            : 'Constitutional & Statutory Foundations'
        }
        description={
          isHi
            ? 'भारतीय संविधान के अनुच्छेद 14, 22(1), 39A तथा विधिक सेवा प्राधिकरण अधिनियम, 1987 की धारा 12 और 13 को सरल भाषा और आधिकारिक स्रोतों के साथ समझें।'
            : 'Plain-language guides to Constitution Articles 14, 22(1), and 39A, Legal Services Authorities Act 1987 (Sections 12 and 13), NALSA, and MPSLSA — with official source references.'
        }
      />

      <div className="bg-[#F7F5F0] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Transparent source note about user's book PDF */}
          <div className="p-4 rounded-md bg-white border-l-4 border-[#D99A32] border border-[#DDD7CB] flex items-start gap-3 text-sm text-[#364452]">
            <Info className="w-5 h-5 text-[#8F5F10] shrink-0 mt-0.5" aria-hidden="true" />
            <p>{isHi ? knowledgeData.bookNote.hi : knowledgeData.bookNote.en}</p>
          </div>

          {/* Constitution section */}
          <section aria-labelledby="constitution-heading">
            <div className="flex items-center gap-2.5 mb-5">
              <BookOpen className="w-5 h-5 text-[#173B66]" aria-hidden="true" />
              <h2
                id="constitution-heading"
                className="text-2xl font-bold text-[#173B66]"
              >
                {isHi
                  ? 'भारत का संविधान — प्रमुख अनुच्छेद'
                  : 'Constitution of India — Key Articles'}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {knowledgeData.constitution.map((art) => (
                <article
                  key={art.id}
                  className="bg-white rounded-md border border-[#DDD7CB] border-t-4 border-t-[#173B66] p-6 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#174B7A] bg-[#EAF1F8] px-2.5 py-1 rounded">
                      {art.code}
                    </span>
                    <VerificationBadge status={art.verificationStatus} lang={lang} />
                  </div>

                  <h3 className="text-lg font-bold text-[#173B66]">
                    {isHi ? art.titleHi : art.title}
                  </h3>

                  <blockquote className="mt-3 pl-3 border-l-2 border-[#D99A32] text-xs text-[#4A5968] italic leading-relaxed">
                    “{art.officialExcerpt}”
                  </blockquote>

                  <p className="mt-4 text-sm text-[#1F2933] leading-relaxed flex-1">
                    {isHi ? art.plainExplanationHi : art.plainExplanation}
                  </p>

                  <p className="mt-3 text-xs text-[#1F6562] bg-[#EBF4F3] p-3 rounded leading-relaxed">
                    <strong className="block mb-0.5">
                      {isHi ? 'यह क्यों महत्वपूर्ण है:' : 'Why it matters:'}
                    </strong>
                    {isHi ? art.whyItMattersHi : art.whyItMatters}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#EEEAE2] text-xs text-[#4A5968] space-y-1">
                    <a
                      href={art.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#174B7A] hover:underline"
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
              <Scale className="w-5 h-5 text-[#287C78]" aria-hidden="true" />
              <h2
                id="statute-heading"
                className="text-2xl font-bold text-[#173B66]"
              >
                {isHi
                  ? 'विधिक सेवा प्राधिकरण अधिनियम, 1987'
                  : 'Legal Services Authorities Act, 1987'}
              </h2>
            </div>

            <div className="space-y-6">
              {knowledgeData.statutes.map((st) => (
                <article
                  key={st.id}
                  className="bg-white rounded-md border border-[#DDD7CB] border-t-4 border-t-[#287C78] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#1F6562]">
                        {st.code}
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-[#173B66]">
                        {isHi ? st.titleHi : st.title}
                      </h3>
                    </div>
                    <VerificationBadge status={st.verificationStatus} lang={lang} />
                  </div>

                  <p className="mt-3 text-[0.96875rem] text-[#364452] leading-relaxed max-w-[75ch]">
                    {isHi ? st.summaryHi : st.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {st.clauses.map((c) => (
                      <li
                        key={c.clause}
                        className="p-3.5 rounded-md bg-[#FAF9F6] border border-[#E3DDD1] text-sm flex items-start gap-2.5"
                      >
                        <span className="font-bold text-[#173B66] shrink-0 bg-[#EBF0F6] px-2 py-0.5 rounded text-xs">
                          {c.clause}
                        </span>
                        <span className="text-[#1F2933] leading-relaxed">
                          {isHi ? c.textHi : c.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-[#EEEAE2] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4A5968]">
                    <a
                      href={st.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#174B7A] hover:underline"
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
              <Landmark className="w-5 h-5 text-[#D99A32]" aria-hidden="true" />
              <h2
                id="institutions-heading"
                className="text-2xl font-bold text-[#173B66]"
              >
                {isHi
                  ? 'प्रमुख आधिकारिक संस्थाएँ'
                  : 'Key Official Institutions'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {knowledgeData.institutions.map((inst) => (
                <article
                  key={inst.id}
                  className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="text-lg font-bold text-[#173B66]">
                        {isHi ? inst.nameHi : inst.name}
                      </h3>
                      <VerificationBadge status={inst.verificationStatus} lang={lang} />
                    </div>
                    <p className="text-sm text-[#364452] leading-relaxed">
                      {isHi ? inst.roleHi : inst.role}
                    </p>
                    {inst.contact && (
                      <p className="mt-3 text-xs font-medium text-[#174B7A] bg-[#F7F5F0] p-2.5 rounded">
                        {inst.contact}
                      </p>
                    )}
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#EEEAE2] flex flex-wrap gap-3 text-xs sm:text-sm">
                    <a
                      href={inst.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#174B7A] hover:underline"
                    >
                      <span>{isHi ? 'आधिकारिक वेबसाइट' : 'Official Website'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={inst.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#1F6562] hover:underline"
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
          <div className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-bold text-[#173B66]">
                {isHi
                  ? 'क्या आप अपना मार्ग खोजना चाहते हैं?'
                  : 'Ready to navigate your next step?'}
              </h2>
              <p className="text-sm text-[#4A5968] mt-0.5">
                {isHi
                  ? 'पात्रता जांचें या मध्य प्रदेश के सभी 55 जिलों में अपना कार्यालय खोजें।'
                  : 'Start with the guided eligibility checker or look up your Madhya Pradesh district.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('eligibility')}
                className="min-h-[44px] px-4 py-2 rounded-md bg-[#173B66] text-white text-sm font-semibold hover:bg-[#122F52] cursor-pointer"
              >
                {isHi ? 'पात्रता जांचें' : 'Check Eligibility'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('districts')}
                className="min-h-[44px] px-4 py-2 rounded-md bg-[#F7F5F0] border border-[#173B66]/35 text-[#173B66] text-sm font-semibold hover:bg-[#ECE8DF] cursor-pointer"
              >
                {isHi ? 'जिला कार्यालय खोजें' : 'Find District Office'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
