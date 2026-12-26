import { ExternalLink, Phone } from 'lucide-react';
import { NyayaPathLogo } from './NyayaPathLogo.jsx';
import { OFFICIAL_URLS } from '../data/content.js';

export function Footer({ t, onNavigate }) {
  const navItems = [
    { route: 'home', label: t.nav.home },
    { route: 'eligibility', label: t.nav.explore },
    { route: 'districts', label: t.nav.districts },
    { route: 'documents', label: t.services.items[2].title },
    { route: 'knowledge', label: t.nav.knowledge },
    { route: 'official-help', label: t.services.items[3].title },
  ];

  return (
    <footer id="about" className="bg-[#0F2947] text-[#E6EEF6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* About NyayaPath */}
          <div className="md:col-span-5">
            <NyayaPathLogo
              variant="light"
              name={t.brand.name}
              sub={t.brand.sub}
            />
            <h2 className="sr-only">{t.footer.aboutHeading}</h2>
            <p className="mt-5 text-[0.9375rem] text-[#CFDCE9] leading-[1.7] max-w-[42ch]">
              {t.footer.aboutText}
            </p>
            <p className="mt-3 text-xs text-[#A8BDD4] tracking-wide">
              {t.footer.aboutNote}
            </p>
          </div>

          {/* Official Resources */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-[#F4D086] mb-4">
              {t.footer.resourcesHeading}
            </h2>
            <ul className="space-y-3.5 text-[0.9375rem]">
              <li>
                <a
                  href={OFFICIAL_URLS.nalsa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2 text-white hover:text-[#F4D086] transition-colors"
                >
                  <ExternalLink
                    className="w-4 h-4 mt-1 shrink-0 text-[#7EC4BF]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="font-semibold block leading-snug">
                      {t.footer.nalsaLabel}
                    </span>
                    <span className="text-xs text-[#B9CBE0] block">
                      {t.footer.nalsaSub}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={OFFICIAL_URLS.mpslsa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2 text-white hover:text-[#F4D086] transition-colors"
                >
                  <ExternalLink
                    className="w-4 h-4 mt-1 shrink-0 text-[#7EC4BF]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="font-semibold block leading-snug">
                      {t.footer.mpslsaLabel}
                    </span>
                    <span className="text-xs text-[#B9CBE0] block">
                      {t.footer.mpslsaSub}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={OFFICIAL_URLS.helplineTel}
                  className="inline-flex items-center gap-2 text-white hover:text-[#F4D086] transition-colors font-semibold"
                >
                  <Phone
                    className="w-4 h-4 shrink-0 text-[#D99A32]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{t.footer.helplineLabel}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-[#F4D086] mb-4">
              {t.footer.navHeading}
            </h2>
            <ul className="space-y-2.5 text-[0.9375rem]">
              {navItems.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-[#DCE5EF] hover:text-white transition-colors inline-block py-0.5 text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mandatory Disclaimer */}
        <div className="mt-8 p-5 rounded-md bg-white/[0.05] border-l-[3px] border-[#D99A32]">
          <h2 className="text-xs font-bold uppercase tracking-[0.09em] text-[#F4D086] mb-1.5">
            {t.footer.disclaimerHeading}
          </h2>
          <p className="text-[0.875rem] text-[#E6EEF6] leading-[1.7] max-w-[90ch]">
            {t.footer.disclaimerText}
          </p>
        </div>

        {/* Photo attribution */}
        {t.footer.photoCredit && (
          <p className="mt-4 text-xs text-[#A8BDD4] leading-relaxed">
            {t.footer.photoCredit}
          </p>
        )}

        {/* Bottom line */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#B9CBE0]">
          <p>{t.footer.bottomLeft}</p>
          <p>{t.footer.bottomRight}</p>
        </div>
      </div>
    </footer>
  );
}
