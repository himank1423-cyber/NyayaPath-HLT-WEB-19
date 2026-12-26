import { useState, useEffect } from 'react';
import { Menu, X, Phone, Info, Globe } from 'lucide-react';
import { NyayaPathLogo } from './NyayaPathLogo.jsx';
import { OFFICIAL_URLS } from '../data/content.js';

export function Header({ t, lang, currentRoute, onNavigate, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { route: 'home', label: t.nav.home },
    { route: 'eligibility', label: t.nav.explore },
    { route: 'districts', label: t.nav.districts },
    { route: 'knowledge', label: t.nav.knowledge },
    { route: 'about', label: t.nav.about },
  ];

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNav = (route) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_0_#DDD7CB]">
      {/* Calm civic independence notice bar */}
      <div className="bg-[#173B66] text-white border-b-2 border-[#D99A32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[0.8125rem]">
          <p className="inline-flex items-center gap-2 text-[#EEF3F8] leading-snug">
            <Info className="w-3.5 h-3.5 shrink-0 text-[#E5B85B]" aria-hidden="true" />
            <span>{t.noticeBar.text}</span>
          </p>
          <a
            href={OFFICIAL_URLS.helplineTel}
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#F4D086] transition-colors shrink-0 rounded px-1.5 py-0.5"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.noticeBar.helplinePrefix}</span>
            <span className="tabular-nums tracking-wide">{OFFICIAL_URLS.helplineNumber}</span>
          </a>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="rounded-md py-1 pr-2 inline-flex items-center cursor-pointer text-left"
            aria-label={`${t.brand.name} — ${t.nav.home}`}
          >
            <NyayaPathLogo
              variant="dark"
              name={t.brand.name}
              sub={t.brand.sub}
            />
          </button>

          {/* Desktop navigation */}
          <nav
            aria-label={t.nav.label}
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2.5 text-[0.9375rem] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#EBF0F6] text-[#173B66] font-semibold'
                      : 'text-[#1F2933] hover:text-[#173B66] hover:bg-[#F7F5F0]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Language toggle & mobile trigger */}
          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label={t.nav.langToggleLabel}
              className="hidden sm:inline-flex items-center rounded-md border border-[#CFC8BA] bg-[#F7F5F0] p-0.5"
            >
              <Globe
                className="w-3.5 h-3.5 text-[#4A5968] ml-2 mr-1 shrink-0"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1.5 min-h-[34px] text-xs font-semibold rounded transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#173B66] text-white'
                    : 'text-[#1F2933] hover:text-[#173B66]'
                }`}
              >
                {t.nav.langEn}
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('hi')}
                aria-pressed={lang === 'hi'}
                className={`px-2.5 py-1.5 min-h-[34px] text-xs font-semibold rounded transition-colors cursor-pointer ${
                  lang === 'hi'
                    ? 'bg-[#173B66] text-white'
                    : 'text-[#1F2933] hover:text-[#173B66]'
                }`}
              >
                {t.nav.langHi}
              </button>
            </div>

            <button
              type="button"
              onClick={() => onLanguageChange(lang === 'en' ? 'hi' : 'en')}
              className="sm:hidden inline-flex items-center justify-center min-h-[44px] px-3 rounded-md border border-[#CFC8BA] bg-[#F7F5F0] text-xs font-semibold text-[#173B66] hover:bg-[#ECE8DF] transition-colors cursor-pointer"
              aria-label={t.nav.langToggleLabel}
            >
              {lang === 'en' ? 'हिन्दी' : 'EN'}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#CFC8BA] text-[#173B66] hover:bg-[#F7F5F0] transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label={t.nav.label}
          className="lg:hidden border-t border-[#DDD7CB] bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center min-h-[48px] px-3 text-left text-base font-medium rounded-md transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#EBF0F6] text-[#173B66] font-semibold'
                      : 'text-[#1F2933] hover:text-[#173B66] hover:bg-[#F7F5F0]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="mt-2 pt-3 border-t border-[#E6E1D7] flex items-center justify-between gap-3 px-1">
              <a
                href={OFFICIAL_URLS.helplineTel}
                className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-md bg-[#F7F5F0] text-sm font-semibold text-[#173B66] hover:bg-[#ECE8DF] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#287C78]" aria-hidden="true" />
                <span>{t.noticeBar.helplinePrefix}</span>
                <span className="tabular-nums">{OFFICIAL_URLS.helplineNumber}</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
