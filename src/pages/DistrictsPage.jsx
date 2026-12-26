import { useMemo } from 'react';
import {
  Phone,
  Mail,
  ExternalLink,
  MapPin,
  User,
  Building2,
  ArrowRight,
  Info,
  AlertCircle,
} from 'lucide-react';
import districtsData from '../data/districts.json';
import servicesData from '../data/services.json';
import { PageHeaderBanner } from '../components/PageHeaderBanner.jsx';
import { JourneyBar } from '../components/JourneyBar.jsx';
import { DistrictSearchSelect } from '../components/DistrictSearchSelect.jsx';
import { VerificationBadge } from '../components/VerificationBadge.jsx';

export function DistrictsPage({ lang, journey, setJourney, onNavigate }) {
  const isHi = lang === 'hi';
  const { districtId, helpType } = journey;

  const selectedDistrict = useMemo(
    () => districtsData.districts.find((d) => d.id === districtId) ?? null,
    [districtId]
  );

  const selectedHelp = useMemo(
    () => servicesData.helpTypes.find((h) => h.id === helpType) ?? null,
    [helpType]
  );

  const { metadata } = districtsData;

  return (
    <div>
      <PageHeaderBanner
        lang={lang}
        eyebrow={
          isHi
            ? `सेवा 02 · सभी ${metadata.totalDistricts} जिले`
            : `Service 02 · All ${metadata.totalDistricts} MP Districts`
        }
        title={isHi ? 'अपना जिला कार्यालय खोजें' : 'Find Your District Office'}
        description={
          isHi
            ? 'मध्य प्रदेश के सभी 55 जिलों में से खोजें और उपलब्ध सत्यापित DLSA एवं TLSC विवरण, आधिकारिक स्रोत और सही शुरुआत बिंदु जानें।'
            : 'Search all 55 current Madhya Pradesh districts to view published DLSA and TLSC records, official sources, verification status, and where to begin.'
        }
      />

      <JourneyBar currentRoute="districts" lang={lang} onNavigate={onNavigate} />

      <div className="bg-[#F7F5F0] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Controls card */}
          <div className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6">
                <DistrictSearchSelect
                  districts={districtsData.districts}
                  value={districtId}
                  onChange={(val) =>
                    setJourney((prev) => ({ ...prev, districtId: val }))
                  }
                  lang={lang}
                  id="finder-district"
                  label={
                    isHi
                      ? '1. अपना जिला चुनें (सभी 55 जिले)'
                      : '1. Select your Madhya Pradesh district (all 55 included)'
                  }
                />
                <p className="mt-2 text-xs text-[#4A5968]">
                  {isHi
                    ? `डेटा सारांश: ${metadata.dlsaCounts.verifiedContact} सत्यापित DLSA संपर्क, ${metadata.dlsaCounts.partialNeedsVerification} आंशिक, ${metadata.dlsaCounts.newDistrictServedViaParentDlsa} नए जिले (मूल DLSA के अधीन)।`
                    : `Dataset summary: ${metadata.dlsaCounts.verifiedContact} verified DLSA contacts, ${metadata.dlsaCounts.partialNeedsVerification} partial, ${metadata.dlsaCounts.newDistrictServedViaParentDlsa} newly formed districts mapped to parent DLSAs · ${metadata.tlscCounts.uniqueEntries} TLSC records.`}
                </p>
              </div>

              <div className="lg:col-span-6">
                <p className="block text-sm font-bold text-[#173B66] mb-2">
                  {isHi
                    ? '2. आपको किस प्रकार की सहायता चाहिए?'
                    : '2. What kind of help do you need?'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {servicesData.helpTypes.map((h) => {
                    const active = helpType === h.id;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setJourney((prev) => ({ ...prev, helpType: h.id }))
                        }
                        className={`text-left px-3.5 py-2.5 min-h-[44px] rounded-md border text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#287C78] text-white border-[#287C78]'
                            : 'bg-[#FAF9F6] text-[#1F2933] border-[#DDD7CB] hover:border-[#287C78]/60'
                        }`}
                      >
                        {isHi ? h.labelHi : h.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Tailored starting point guidance */}
            {selectedHelp && (
              <div className="p-4 sm:p-5 rounded-md bg-[#EBF4F3] border-l-4 border-[#287C78]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1F6562] mb-1">
                  {isHi ? 'सुझाया गया शुरुआत बिंदु' : 'Suggested Starting Point'}
                </p>
                <p className="text-[0.9375rem] text-[#1F2933] leading-relaxed">
                  {isHi ? selectedHelp.recommendationHi : selectedHelp.recommendation}
                </p>
              </div>
            )}
          </div>

          {/* Selected district result */}
          {selectedDistrict ? (
            <div className="space-y-6">
              {/* DLSA Card */}
              <article className="bg-white rounded-md border border-[#DDD7CB] overflow-hidden">
                <div className="h-1.5 bg-[#173B66]" aria-hidden="true" />
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E6E1D7]">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#4A5968]">
                        {isHi
                          ? `${selectedDistrict.division} संभाग · जिला विधिक सेवा प्राधिकरण`
                          : `${selectedDistrict.division} Division · District Legal Services Authority`}
                      </p>
                      <h2 className="mt-1 text-2xl sm:text-[1.75rem] font-bold text-[#173B66]">
                        {isHi
                          ? `${selectedDistrict.nameHi} (${selectedDistrict.name})`
                          : selectedDistrict.name}
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-[#174B7A]">
                        {selectedDistrict.dlsa.name}
                      </p>
                    </div>
                    <VerificationBadge
                      status={selectedDistrict.dlsa.verificationStatus}
                      lang={lang}
                    />
                  </div>

                  {selectedDistrict.dlsa.officeNote && (
                    <div className="mt-5 p-4 rounded-md bg-[#FBF4E7] border border-[#EED29E] flex items-start gap-2.5 text-sm text-[#364452]">
                      <AlertCircle className="w-4 h-4 text-[#8F5F10] shrink-0 mt-0.5" aria-hidden="true" />
                      <p>{selectedDistrict.dlsa.officeNote}</p>
                    </div>
                  )}

                  <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 text-[0.9375rem]">
                    <div className="flex items-start gap-3">
                      <User className="w-5 h-5 text-[#173B66] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#4A5968]">
                          {isHi ? 'सचिव (DLSA Secretary)' : 'Secretary (per MPSLSA PDF)'}
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#1F2933]">
                          {selectedDistrict.dlsa.secretary ||
                            (isHi ? 'सत्यापन आवश्यक' : 'Needs verification')}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-[#287C78] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#4A5968]">
                          {isHi ? 'टेलीफ़ोन नंबर' : 'Telephone'}
                        </dt>
                        <dd className="mt-0.5">
                          {selectedDistrict.dlsa.phone ? (
                            <a
                              href={`tel:${selectedDistrict.dlsa.phone.replace(/[^0-9+]/g, '')}`}
                              className="font-semibold text-[#174B7A] hover:underline tabular-nums"
                            >
                              {selectedDistrict.dlsa.phone}
                            </a>
                          ) : (
                            <span className="text-[#8F5F10] font-medium">
                              {isHi
                                ? 'प्रकाशित नहीं — आधिकारिक निर्देशिका में सत्यापित करें'
                                : 'Needs verification (not published in MPSLSA PDF)'}
                            </span>
                          )}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-[#174B7A] shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="min-w-0">
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#4A5968]">
                          {isHi ? 'आधिकारिक ईमेल' : 'Official Email'}
                        </dt>
                        <dd className="mt-0.5 break-all">
                          {selectedDistrict.dlsa.email ? (
                            <a
                              href={`mailto:${selectedDistrict.dlsa.email}`}
                              className="font-semibold text-[#174B7A] hover:underline"
                            >
                              {selectedDistrict.dlsa.email}
                            </a>
                          ) : (
                            <span className="text-[#8F5F10] font-medium">
                              {isHi
                                ? 'प्रकाशित नहीं — आधिकारिक निर्देशिका में सत्यापित करें'
                                : 'Needs verification (not published in MPSLSA PDF)'}
                            </span>
                          )}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#D99A32] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#4A5968]">
                          {isHi ? 'सटीक पता' : 'Office Address'}
                        </dt>
                        <dd className="mt-0.5 text-sm text-[#4A5968]">
                          {selectedDistrict.dlsa.address ||
                            (isHi
                              ? 'MPSLSA निर्देशिका PDF में सटीक सड़क पता प्रकाशित नहीं है — यात्रा से पहले फ़ोन या आधिकारिक पोर्टल से पुष्टि करें।'
                              : selectedDistrict.dlsa.addressNote)}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  {/* Official Links & Provenance */}
                  <div className="mt-6 pt-5 border-t border-[#E6E1D7] flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                    <a
                      href={selectedDistrict.officialDistrictUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#F7F5F0] border border-[#CFC8BA] font-semibold text-[#173B66] hover:bg-[#ECE8DF]"
                    >
                      <span>{isHi ? 'जिला आधिकारिक वेबसाइट (.nic.in)' : 'Official District Portal (.nic.in)'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={selectedDistrict.dlsa.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#F7F5F0] border border-[#CFC8BA] font-semibold text-[#174B7A] hover:bg-[#ECE8DF]"
                    >
                      <span>{isHi ? 'MPSLSA आधिकारिक निर्देशिका' : 'MPSLSA Directory Page'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={selectedDistrict.dlsa.sourcePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white border border-[#DDD7CB] font-medium text-[#4A5968] hover:text-[#173B66]"
                    >
                      <span>{isHi ? 'स्रोत PDF' : 'Source PDF'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <span className="text-xs text-[#4A5968] sm:ml-auto">
                      {isHi
                        ? `अंतिम जांच: ${selectedDistrict.dlsa.lastCheckedDate}`
                        : `Last checked: ${selectedDistrict.dlsa.lastCheckedDate}`}
                    </span>
                  </div>
                </div>
              </article>

              {/* TLSC List */}
              <article className="bg-white rounded-md border border-[#DDD7CB] overflow-hidden">
                <div className="h-1.5 bg-[#287C78]" aria-hidden="true" />
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-xl font-bold text-[#173B66]">
                        {isHi
                          ? `तहसील / तालुका विधिक सेवा समितियाँ (TLSC) — ${selectedDistrict.tlscs.length}`
                          : `Tehsil / Taluka Legal Services Committees (TLSC) — ${selectedDistrict.tlscs.length}`}
                      </h3>
                      <p className="text-sm text-[#4A5968] mt-0.5">
                        {isHi
                          ? 'आधिकारिक MPSLSA TLSC सूची PDF से प्राप्त विवरण।'
                          : 'Extracted from the official 16-page MPSLSA TLSC contact PDF.'}
                      </p>
                    </div>
                    <a
                      href={metadata.sources.mpslsaTlscPage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B7A] hover:underline"
                    >
                      <span>{isHi ? 'आधिकारिक TLSC पृष्ठ' : 'Official TLSC page'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  {selectedDistrict.tlscs.length === 0 ? (
                    <div className="p-4 rounded-md bg-[#F7F5F0] border border-[#DDD7CB] text-sm text-[#4A5968]">
                      {isHi ? (
                        <>
                          आधिकारिक MPSLSA TLSC PDF में इस जिले के लिए अलग तहसील समिति प्रविष्टि सूचीबद्ध नहीं है। कृपया सीधे ऊपर दिए{' '}
                          <strong>{selectedDistrict.dlsa.name}</strong> या आधिकारिक निर्देशिका से पुष्टि करें।
                        </>
                      ) : (
                        <>
                          No separate tehsil-level TLSC entry is published for this district in the MPSLSA TLSC PDF. Please verify directly with{' '}
                          <strong>{selectedDistrict.dlsa.name}</strong> above or the official directory.
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedDistrict.tlscs.map((item) => (
                        <div
                          key={`${item.name}-${item.address}`}
                          className="p-4 sm:p-5 rounded-md bg-[#FAF9F6] border border-[#E3DDD1] flex flex-col gap-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-bold text-[#173B66] inline-flex items-center gap-2">
                              <Building2 className="w-4 h-4 text-[#287C78] shrink-0" aria-hidden="true" />
                              <span>{item.name}</span>
                            </h4>
                            <VerificationBadge status={item.verificationStatus} lang={lang} />
                          </div>
                          <p className="text-sm text-[#364452] leading-relaxed">
                            {item.address}
                          </p>
                          <p className="text-sm">
                            {item.phone ? (
                              <a
                                href={`tel:${item.phone.split(',')[0].replace(/[^0-9+]/g, '')}`}
                                className="inline-flex items-center gap-1.5 font-semibold text-[#174B7A] hover:underline tabular-nums"
                              >
                                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{item.phone}</span>
                              </a>
                            ) : (
                              <span className="text-xs font-medium text-[#8F5F10]">
                                {isHi
                                  ? 'फ़ोन नंबर PDF में प्रकाशित नहीं — सत्यापन आवश्यक'
                                  : 'Phone not published in PDF — needs verification'}
                              </span>
                            )}
                          </p>
                          {item.note && (
                            <p className="text-xs text-[#4A5968] italic">{item.note}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>

              {/* Journey CTA */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('documents')}
                  className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md bg-[#173B66] text-white font-semibold text-sm hover:bg-[#122F52] transition-colors cursor-pointer"
                >
                  <span>{isHi ? 'अगला कदम: दस्तावेज़ तैयार करें' : 'Next step: Prepare Your Documents'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('official-help')}
                  className="inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md bg-white border border-[#173B66]/35 text-[#173B66] font-semibold text-sm hover:bg-[#ECE8DF] transition-colors cursor-pointer"
                >
                  <span>{isHi ? 'आधिकारिक आवेदन और 15100 देखें' : 'View Official Help & 15100'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-md border border-[#DDD7CB] p-8 text-center">
              <MapPin className="w-8 h-8 text-[#287C78] mx-auto mb-3" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#173B66]">
                {isHi
                  ? 'विवरण देखने के लिए ऊपर से कोई जिला चुनें'
                  : 'Select a Madhya Pradesh district above to view available details'}
              </h2>
              <p className="mt-1.5 text-sm text-[#4A5968] max-w-lg mx-auto">
                {isHi
                  ? 'सभी 55 वर्तमान जिले (मऊगंज, मैहर और पांढुरना सहित) खोजने योग्य सूची में शामिल हैं।'
                  : 'All 55 current districts (including Maihar, Mauganj, Niwari, and Pandhurna) are included in the searchable selector.'}
              </p>
            </div>
          )}

          {/* DLSA vs TLSC Explainer */}
          <section
            aria-labelledby="dlsa-tlsc-heading"
            className="bg-white rounded-md border border-[#DDD7CB] p-6 sm:p-8"
          >
            <h2
              id="dlsa-tlsc-heading"
              className="text-xl font-bold text-[#173B66] mb-2"
            >
              {isHi
                ? 'DLSA और TLSC में क्या अंतर है?'
                : 'Difference between DLSA and TLSC'}
            </h2>
            <p className="text-sm text-[#4A5968] mb-5 max-w-[70ch]">
              {isHi
                ? 'हर व्यक्ति को सीधे जिला न्यायालय नहीं भेजा जाना चाहिए। सही प्राधिकरण आपके निवास/मामले के स्थान और न्यायालय स्तर पर निर्भर करता है।'
                : 'Not everyone needs to travel straight to the District Court. The right authority depends on where your matter arises and which court handles it.'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-md bg-[#F7F5F0] border-l-4 border-[#173B66]">
                <h3 className="font-bold text-[#173B66]">
                  {isHi
                    ? 'DLSA — जिला विधिक सेवा प्राधिकरण'
                    : 'DLSA — District Legal Services Authority'}
                </h3>
                <p className="mt-2 text-sm text-[#364452] leading-relaxed">
                  {isHi
                    ? 'जिला स्तर पर जिला न्यायाधीश की अध्यक्षता में कार्य करता है। यह तहसील समितियों (TLSC) का समन्वय करता है, जिला स्तर पर लोक अदालतें आयोजित करता है और जिला व पारिवारिक न्यायालय मामलों के लिए मुख्य संपर्क केंद्र है।'
                    : 'Operates at the district level under the District Judge as Chairman. It coordinates TLSCs across the district, organises district-level Lok Adalats, and handles district-level legal-aid requests.'}
                </p>
              </div>
              <div className="p-5 rounded-md bg-[#F7F5F0] border-l-4 border-[#287C78]">
                <h3 className="font-bold text-[#173B66]">
                  {isHi
                    ? 'TLSC — तहसील / तालुका विधिक सेवा समिति'
                    : 'TLSC — Tehsil / Taluka Legal Services Committee'}
                </h3>
                <p className="mt-2 text-sm text-[#364452] leading-relaxed">
                  {isHi
                    ? 'तहसील/तालुका स्तर पर क्षेत्र के वरिष्ठतम न्यायिक अधिकारी की अध्यक्षता में कार्य करता है। स्थानीय सिविल न्यायालय से जुड़े मामलों और तहसील-स्तरीय लोक अदालतों के लिए यह नज़दीकी शुरुआत बिंदु हो सकता है।'
                    : 'Operates at the taluka/tehsil level chaired by the senior-most judicial officer of that area. For local civil-court matters and tehsil Lok Adalats, TLSC is often the closest first point of contact.'}
                </p>
              </div>
            </div>
            <p className="mt-4 inline-flex items-start gap-2 text-xs text-[#4A5968]">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#173B66]" aria-hidden="true" />
              <span>
                {isHi
                  ? 'यदि आपका मामला हाई कोर्ट से संबंधित है, तो जबलपुर, इंदौर या ग्वालियर स्थित हाई कोर्ट विधिक सेवा समिति लागू हो सकती है। पुष्टि हेतु 15100 पर कॉल करें।'
                  : 'For High Court matters, the relevant High Court Legal Services Committee (Jabalpur, Indore, or Gwalior) may apply. Call 15100 to verify.'}
              </span>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
