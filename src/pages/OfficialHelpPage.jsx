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
          title: '1. सामान्य दिशा के लिए 15100 पर कॉल करें',
          text: 'यात्रा करने से पहले यह पूछने के लिए राष्ट्रीय निःशुल्क विधिक सहायता हेल्पलाइन 15100 से संपर्क करें कि आपके मामले के लिए कौन-सा कार्यालय सही है।',
        },
        {
          icon: Building2,
          title: '2. सही स्तर के प्राधिकरण से जुड़ें',
          text: 'तहसील/तालुका दीवानी मामलों के लिए TLSC, जिला व पारिवारिक न्यायालय मामलों के लिए DLSA, और उच्च न्यायालय मामलों के लिए संबंधित HCLSC (जबलपुर/इंदौर/ग्वालियर) से संपर्क करें।',
        },
        {
          icon: FileText,
          title: '3. ऑनलाइन आवेदन या ऑफ़लाइन फ़ॉर्म जमा करें',
          text: 'आप आधिकारिक NALSA LSMS पोर्टल पर ऑनलाइन आवेदन कर सकते हैं या सीधे संबंधित प्राधिकरण के फ्रंट ऑफ़िस में लिखित आवेदन दे सकते हैं।',
        },
        {
          icon: Scale,
          title: '4. आधिकारिक पुष्टि एवं आवेदन संख्या सुरक्षित रखें',
          text: 'आवेदन करने पर प्राप्त डायरी/संदर्भ संख्या सुरक्षित रखें। पात्रता और सहायता का अंतिम निर्णय संबंधित प्राधिकरण द्वारा किया जाता है।',
        },
      ]
    : [
        {
          icon: Phone,
          title: '1. Call 15100 for general direction',
          text: 'Before travelling, contact the toll-free NALSA helpline 15100 to ask which office handles your type of matter.',
        },
        {
          icon: Building2,
          title: '2. Approach the appropriate authority level',
          text: 'Use the TLSC for tehsil/taluka civil matters, the DLSA for District/Family Court matters, or the relevant High Court Legal Services Committee (Jabalpur, Indore, or Gwalior) for High Court matters.',
        },
        {
          icon: FileText,
          title: '3. Submit an official online or offline request',
          text: 'You can file directly through the official NALSA LSMS online application portal below, or visit the concerned authority’s Front Office.',
        },
        {
          icon: Scale,
          title: '4. Keep your official reference number',
          text: 'Save any diary or application number generated so you can track status directly with the official authority. Eligibility and timelines are determined solely by that authority.',
        },
      ];

  return (
    <div>
      <PageHeaderBanner
        lang={lang}
        eyebrow={isHi ? 'सेवा 04 · सत्यापित आधिकारिक चैनल' : 'Service 04 · Verified Official Channels'}
        title={isHi ? 'आधिकारिक सहायता प्राप्त करें' : 'Get Official Help'}
        description={
          isHi
            ? 'NALSA हेल्पलाइन 15100, ऑनलाइन विधिक सहायता आवेदन लिंक, MPSLSA मुख्यालय और सत्यापित सरकारी पोर्टल।'
            : 'Verified direct access to the NALSA helpline 15100, official online legal-aid application links, MPSLSA headquarters, and checked public portals.'
        }
      />

      <JourneyBar currentRoute="official-help" lang={lang} onNavigate={onNavigate} />

      <div className="bg-[#F7F5F0] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Top 2 focal cards: 15100 + Online Application */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* NALSA 15100 */}
            <div className="bg-[#173B66] text-white rounded-md p-7 sm:p-8 border-t-4 border-[#D99A32] flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#F4D086]">
                  {isHi ? officialData.helpline.labelHi : officialData.helpline.label}
                </p>
                <p className="mt-2 text-[3.5rem] font-bold leading-none tabular-nums tracking-wide">
                  {officialData.helpline.number}
                </p>
                <p className="mt-4 text-sm text-[#DCE5EF] leading-relaxed">
                  {isHi ? officialData.helpline.noteHi : officialData.helpline.note}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={officialData.helpline.telHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md bg-white text-[#173B66] font-semibold text-sm hover:bg-[#F7F5F0] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? '15100 पर कॉल करें' : 'Call 15100'}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md border border-white/60 text-white font-semibold text-sm hover:bg-white/15 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#7EC4BF]" aria-hidden="true" />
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
            <div className="bg-white rounded-md border border-[#DDD7CB] border-t-4 border-t-[#287C78] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1F6562]">
                    {isHi ? 'आधिकारिक ऑनलाइन आवेदन' : 'Official Online Application'}
                  </p>
                  <VerificationBadge status="Verified" lang={lang} />
                </div>
                <h2 className="mt-3 text-2xl font-bold text-[#173B66] leading-snug">
                  {isHi
                    ? 'NALSA विधिक सेवा प्रबंधन प्रणाली (LSMS)'
                    : 'NALSA Legal Services Management System (LSMS)'}
                </h2>
                <p className="mt-3 text-[0.9375rem] text-[#4A5968] leading-relaxed">
                  {isHi
                    ? 'यह आधिकारिक राष्ट्रीय पोर्टल सीधे MPSLSA वेबसाइट से जुड़ा है। यहाँ से आप निःशुल्क विधिक सहायता के लिए आवेदन जमा कर सकते हैं और स्थिति ट्रैक कर सकते हैं।'
                    : 'Official national portal linked directly from the MPSLSA website for submitting a free legal-aid application and tracking status.'}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {applyPortal && (
                  <a
                    href={applyPortal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md bg-[#287C78] text-white font-semibold text-sm hover:bg-[#1F6562] transition-colors"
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
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md border border-[#173B66]/35 text-[#173B66] font-semibold text-sm hover:bg-[#F7F5F0] transition-colors"
                  >
                    <span>{isHi ? 'आवेदन स्थिति / LSMS होम' : 'Track Status / LSMS Home'}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* MPSLSA Headquarters */}
          <section className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#173B66]">
                  {isHi ? 'राज्य मुख्यालय' : 'State Headquarters'}
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#173B66]">
                  {isHi ? officialData.mpslsaHq.nameHi : officialData.mpslsaHq.name}
                </h2>
              </div>
              <VerificationBadge status={officialData.mpslsaHq.verificationStatus} lang={lang} />
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D99A32] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#4A5968]">
                    {isHi ? 'पता' : 'Address'}
                  </dt>
                  <dd className="mt-0.5 text-[#1F2933] leading-relaxed">
                    {officialData.mpslsaHq.address}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#287C78] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#4A5968]">
                    {isHi ? 'फ़ोन नंबर' : 'Telephone'}
                  </dt>
                  <dd className="mt-0.5 space-y-0.5 tabular-nums">
                    {officialData.mpslsaHq.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/[^0-9]/g, '')}`}
                        className="block font-semibold text-[#174B7A] hover:underline"
                      >
                        {ph}
                      </a>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#174B7A] shrink-0 mt-1" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#4A5968]">
                    {isHi ? 'आधिकारिक ईमेल' : 'Official Emails'}
                  </dt>
                  <dd className="mt-0.5 space-y-1 break-all">
                    <a
                      href={`mailto:${officialData.mpslsaHq.email}`}
                      className="block font-semibold text-[#174B7A] hover:underline"
                    >
                      {officialData.mpslsaHq.email}
                    </a>
                    <a
                      href={`mailto:${officialData.mpslsaHq.grievanceEmail}`}
                      className="block text-xs text-[#4A5968] hover:underline"
                    >
                      {isHi ? 'शिकायत:' : 'Grievance:'} {officialData.mpslsaHq.grievanceEmail}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
            <p className="mt-4 text-xs text-[#4A5968]">
              {isHi
                ? `सदस्य सचिव (MPSLSA निर्देशिका के अनुसार): ${officialData.mpslsaHq.memberSecretary} · अंतिम जांच: ${officialData.mpslsaHq.lastCheckedDate}`
                : `Member Secretary (per MPSLSA Directory): ${officialData.mpslsaHq.memberSecretary} · Last checked: ${officialData.mpslsaHq.lastCheckedDate}`}
            </p>
          </section>

          {/* How to approach */}
          <section className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#173B66] mb-5">
              {isHi
                ? 'उचित आधिकारिक प्राधिकरण से कैसे संपर्क करें'
                : 'How to approach the right official authority'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {approachSteps.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.title}
                    className="p-5 rounded-md bg-[#FAF9F6] border border-[#E3DDD1] flex items-start gap-3.5"
                  >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#EBF0F6] text-[#173B66] shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-bold text-[#173B66] text-[0.96875rem]">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#4A5968] leading-relaxed">
                        {s.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-5 p-3.5 rounded-md bg-[#FBF4E7] border border-[#EED29E] flex items-start gap-2 text-xs text-[#364452]">
              <AlertCircle className="w-4 h-4 text-[#8F5F10] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {isHi
                  ? 'न्यायपथ किसी प्रतिक्रिया समय, सेवा उपलब्धता या कानूनी परिणाम की गारंटी नहीं देता। सभी आधिकारिक निर्णय संबंधित विधिक सेवा प्राधिकरण द्वारा लिए जाते हैं।'
                  : 'NyayaPath does not promise response times, specific operating hours, or guaranteed legal outcomes. All decisions rest solely with the relevant official Legal Services Authority.'}
              </span>
            </p>
          </section>

          {/* All verified official links table */}
          <section className="bg-white rounded-md border border-[#DDD7CB] overflow-hidden">
            <div className="p-6 sm:p-8 pb-4">
              <h2 className="text-xl font-bold text-[#173B66]">
                {isHi
                  ? 'सत्यापित आधिकारिक वेबसाइटें एवं स्रोत'
                  : 'Verified official websites & URL check log'}
              </h2>
              <p className="mt-1 text-sm text-[#4A5968]">
                {isHi
                  ? `अंतिम जांच दिनांक: ${officialData.lastCheckedDate}`
                  : `Last checked: ${officialData.lastCheckedDate}`}
              </p>
            </div>
            <div className="divide-y divide-[#ECE8DF]">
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
                      className="inline-flex items-center gap-1.5 font-bold text-[#174B7A] hover:underline break-words"
                    >
                      <span>{isHi ? p.titleHi : p.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="text-xs sm:text-sm text-[#4A5968] mt-0.5">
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
