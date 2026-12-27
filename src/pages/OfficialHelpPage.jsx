import { useState } from 'react';
import {
  Phone,
  Copy,
  Check,
  ExternalLink,
  Mail,
  MapPin,
  FileText,
  Building2,
  Scale,
  AlertCircle,
} from 'lucide-react';
import officialData from '../data/officialResources.json';
import { PageHeaderBanner } from '../components/PageHeaderBanner.jsx';
import { JourneyBar } from '../components/JourneyBar.jsx';
import { VerificationBadge } from '../components/VerificationBadge.jsx';

export function OfficialHelpPage({ lang, onNavigate }) {
  const isHi = lang === 'hi';
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(officialData.helpline.number);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = officialData.helpline.number;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const applyPortal = officialData.portals.find((p) => p.id === 'lsams-apply');
  const lsamsHome = officialData.portals.find((p) => p.id === 'lsams-home');

  const approachSteps = isHi
    ? [
        {
          icon: Phone,
          title: '1. पहले 15100 पर कॉल करें',
          text: 'घर से निकलने से पहले मुफ़्त हेल्पलाइन 15100 पर कॉल करें और पूछें कि आपके काम के लिए कौन-सा दफ़्तर सही है।',
        },
        {
          icon: Building2,
          title: '2. सही दफ़्तर चुनें',
          text: 'तहसील कोर्ट के मामलों के लिए तहसील दफ़्तर (TLSC) और जिला या पारिवारिक कोर्ट के लिए जिला दफ़्तर (DLSA) जाएँ।',
        },
        {
          icon: FileText,
          title: '3. ऑनलाइन या दफ़्तर में अर्ज़ी दें',
          text: 'आप ऊपर दिए लिंक से ऑनलाइन फ़ॉर्म भर सकते हैं या सीधे दफ़्तर जाकर अर्ज़ी जमा कर सकते हैं।',
        },
        {
          icon: Scale,
          title: '4. अपनी अर्ज़ी का नंबर संभाल कर रखें',
          text: 'अर्ज़ी देने के बाद जो नंबर मिले, उसे संभालें ताकि आप अपनी अर्ज़ी की जानकारी देख सकें। अंतिम फ़ैसला दफ़्तर करता है।',
        },
      ]
    : [
        {
          icon: Phone,
          title: '1. Call 15100 first',
          text: 'Before leaving home, call free helpline 15100 and ask which office handles your problem.',
        },
        {
          icon: Building2,
          title: '2. Go to the right office',
          text: 'Use your tehsil office (TLSC) for tehsil court matters, or your district office (DLSA) for District and Family Court matters.',
        },
        {
          icon: FileText,
          title: '3. Apply online or in person',
          text: 'Fill the official online form above, or go directly to the office desk to hand in a written request.',
        },
        {
          icon: Scale,
          title: '4. Keep your application number safe',
          text: 'Save the slip or number they give you so you can check your update later. Only the official office makes the final decision.',
        },
      ];

  return (
    <div>
      <PageHeaderBanner
        lang={lang}
        eyebrow={isHi ? 'कदम 04 · सरकारी मदद' : 'Step 04 · Official Contacts'}
        title={isHi ? 'सरकारी कानूनी मदद से संपर्क करें' : 'Contact Official Help'}
        description={
          isHi
            ? 'मुफ़्त हेल्पलाइन 15100 पर कॉल करें, ऑनलाइन अर्ज़ी दें या सही सरकारी वेबसाइट खोलें।'
            : 'Call free helpline 15100, apply online, or visit official government legal-help websites.'
        }
      />

      <JourneyBar currentRoute="official-help" lang={lang} onNavigate={onNavigate} />

      <div className="bg-[var(--np-bg)] py-10 sm:py-14 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Top 2 focal cards: 15100 + Online Application */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* NALSA 15100 */}
            <div className="bg-[var(--np-primary-deep)] text-white rounded-2xl p-7 sm:p-8 border-t-4 border-[var(--np-accent)] shadow-[0_18px_40px_-22px_rgba(23,59,67,0.35)] flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--np-blob-2)]">
                  {isHi ? officialData.helpline.labelHi : officialData.helpline.label}
                </p>
                <p className="mt-2 text-[3.5rem] font-bold leading-none tabular-nums tracking-wide">
                  {officialData.helpline.number}
                </p>
                <p className="mt-4 text-sm text-[var(--np-border)] leading-relaxed">
                  {isHi ? officialData.helpline.noteHi : officialData.helpline.note}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={officialData.helpline.telHref}
                  className="btn-shine inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-[var(--np-primary)] text-white font-semibold text-sm hover:bg-[var(--np-primary-hover)] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? '15100 पर कॉल करें' : 'Call 15100'}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full border border-white/55 text-white font-semibold text-sm hover:bg-white/15 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--np-blob-1)]" aria-hidden="true" />
                      <span>{isHi ? '15100 कॉपी हो गया' : 'Copied 15100'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{isHi ? 'नंबर कॉपी करें' : 'Copy number'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Official Online Application */}
            <div className="bg-white rounded-2xl border border-[var(--np-border)] border-t-4 border-t-[var(--np-primary)] shadow-[0_12px_32px_-20px_rgba(23,59,67,0.16)] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--np-teal)]">
                    {isHi ? 'आधिकारिक ऑनलाइन आवेदन' : 'Official Online Application'}
                  </p>
                  <VerificationBadge status="Verified" lang={lang} />
                </div>
                <h2 className="mt-3 text-2xl font-bold text-[var(--np-primary-deep)] leading-snug">
                  {isHi
                    ? 'ऑनलाइन अर्ज़ी दें (NALSA LSMS)'
                    : 'Apply Online for Free Legal Help'}
                </h2>
                <p className="mt-3 text-[0.9375rem] text-[var(--np-muted)] leading-relaxed">
                  {isHi
                    ? 'यह सरकारी वेबसाइट सीधे MPSLSA से जुड़ी है। यहाँ आप मुफ़्त कानूनी मदद के लिए अर्ज़ी डाल सकते हैं और उसकी स्थिति देख सकते हैं।'
                    : 'This is the official government website linked from MPSLSA. You can fill a free legal-help form and check your application status here.'}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {applyPortal && (
                  <a
                    href={applyPortal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-[var(--np-primary)] text-white font-semibold text-sm hover:bg-[var(--np-primary-hover)] transition-colors"
                  >
                    <span>{isHi ? 'ऑनलाइन आवेदन खोलें' : 'Open Application Form'}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {lsamsHome && (
                  <a
                    href={lsamsHome.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full border border-[var(--np-primary)]/35 text-[var(--np-primary)] font-semibold text-sm hover:bg-[var(--np-bg-soft)]/60 transition-colors"
                  >
                    <span>{isHi ? 'आवेदन स्थिति / LSMS होम' : 'Track Status / LSMS Home'}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* MPSLSA Headquarters */}
          <section className="bg-white rounded-2xl border border-[var(--np-border)] shadow-[0_12px_32px_-20px_rgba(23,59,67,0.14)] p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--np-primary-deep)]">
                  {isHi ? 'राज्य मुख्यालय' : 'State Headquarters'}
                </p>
                <h2 className="mt-1 text-xl font-bold text-[var(--np-primary-deep)]">
                  {isHi ? officialData.mpslsaHq.nameHi : officialData.mpslsaHq.name}
                </h2>
              </div>
              <VerificationBadge status={officialData.mpslsaHq.verificationStatus} lang={lang} />
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--np-accent)] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[var(--np-muted)]">
                    {isHi ? 'पता' : 'Address'}
                  </dt>
                  <dd className="mt-0.5 text-[var(--np-ink)] leading-relaxed">
                    {officialData.mpslsaHq.address}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[var(--np-teal)] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[var(--np-muted)]">
                    {isHi ? 'फ़ोन नंबर' : 'Telephone'}
                  </dt>
                  <dd className="mt-0.5 space-y-0.5 tabular-nums">
                    {officialData.mpslsaHq.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/[^0-9]/g, '')}`}
                        className="block font-semibold text-[var(--np-primary)] hover:underline"
                      >
                        {ph}
                      </a>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[var(--np-primary)] shrink-0 mt-1" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[var(--np-muted)]">
                    {isHi ? 'आधिकारिक ईमेल' : 'Official Emails'}
                  </dt>
                  <dd className="mt-0.5 space-y-1 break-all">
                    <a
                      href={`mailto:${officialData.mpslsaHq.email}`}
                      className="block font-semibold text-[var(--np-primary)] hover:underline"
                    >
                      {officialData.mpslsaHq.email}
                    </a>
                    <a
                      href={`mailto:${officialData.mpslsaHq.grievanceEmail}`}
                      className="block text-xs text-[var(--np-muted)] hover:underline"
                    >
                      {isHi ? 'शिकायत:' : 'Grievance:'} {officialData.mpslsaHq.grievanceEmail}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
            <p className="mt-4 text-xs text-[var(--np-muted)]">
              {isHi
                ? `सदस्य सचिव (MPSLSA निर्देशिका के अनुसार): ${officialData.mpslsaHq.memberSecretary} · अंतिम जांच: ${officialData.mpslsaHq.lastCheckedDate}`
                : `Member Secretary (per MPSLSA Directory): ${officialData.mpslsaHq.memberSecretary} · Last checked: ${officialData.mpslsaHq.lastCheckedDate}`}
            </p>
          </section>

          {/* How to approach */}
          <section className="bg-white rounded-2xl border border-[var(--np-border)] shadow-[0_12px_32px_-20px_rgba(23,59,67,0.14)] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[var(--np-primary-deep)] mb-5">
              {isHi
                ? 'सरकारी दफ़्तर में कैसे मदद लें (4 आसान कदम)'
                : 'How to get official help (4 easy steps)'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {approachSteps.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.title}
                    className="p-5 rounded-md bg-[var(--np-bg)] border border-[var(--np-border)] flex items-start gap-3.5"
                  >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[var(--np-primary-soft)] text-[var(--np-primary-deep)] shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-bold text-[var(--np-primary-deep)] text-[0.96875rem]">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--np-muted)] leading-relaxed">
                        {s.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-5 p-3.5 rounded-md bg-[var(--np-accent-soft)] border border-[var(--np-border)] flex items-start gap-2 text-xs text-[var(--np-ink)]">
              <AlertCircle className="w-4 h-4 text-[var(--np-accent-ink)] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {isHi
                  ? 'न्यायपथ यह गारंटी नहीं देता कि फ़ोन कब उठेगा या केस का फ़ैसला क्या होगा। अंतिम निर्णय केवल सरकारी विधिक सेवा प्राधिकरण करता है।'
                  : 'NyayaPath cannot promise call timings, response times, or case results. Only the official Legal Services Authority makes the final decision.'}
              </span>
            </p>
          </section>

          {/* All verified official links table */}
          <section className="bg-white rounded-2xl border border-[var(--np-border)] shadow-[0_12px_32px_-20px_rgba(23,59,67,0.14)] overflow-hidden">
            <div className="p-6 sm:p-8 pb-4">
              <h2 className="text-xl font-bold text-[var(--np-primary-deep)]">
                {isHi
                  ? 'सत्यापित आधिकारिक वेबसाइटें एवं स्रोत'
                  : 'Verified official websites & URL check log'}
              </h2>
              <p className="mt-1 text-sm text-[var(--np-muted)]">
                {isHi
                  ? `अंतिम जांच दिनांक: ${officialData.lastCheckedDate}`
                  : `Last checked: ${officialData.lastCheckedDate}`}
              </p>
            </div>
            <div className="divide-y divide-[var(--np-bg-soft)]">
              {officialData.portals.map((p) => (
                <div
                  key={p.id}
                  className="px-6 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-[var(--np-primary)] hover:underline break-words"
                    >
                      <span>{isHi ? p.titleHi : p.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="text-xs sm:text-sm text-[var(--np-muted)] mt-0.5">
                      {isHi ? p.descriptionHi : p.description}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <VerificationBadge status={p.verificationStatus} lang={lang} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
