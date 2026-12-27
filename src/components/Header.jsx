import { useState, useEffect } from 'react';
import { Menu, X, Phone, Info } from 'lucide-react';
import { NyayaPathLogo } from './NyayaPathLogo.jsx';
import { OFFICIAL_URLS } from '../data/content.js';

export function Header({ t, lang, currentRoute, onNavigate, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { route: 'home', label: t.nav.home },
    { route: 'eligibility', label: t.nav.explore },
    { route: 'districts', label: t.nav.districts },
    { route: 'knowledge', label: t.nav.knowledge },
    { route: 'about', label: t.nav.about },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'header-glass shadow-[0_8px_28px_-14px_rgba(19,46,99,0.16)] border-b border-[var(--np-border)]'
          : 'bg-white/95 border-b border-[var(--np-border)]/70'
      }`}
    >
      {/* Slim, calm disclaimer strip */}
      <div className="bg-[var(--np-bg-soft)] border-b-2 border-[var(--np-accent)]/70 text-[var(--np-ink)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[0.75rem]">
          <p className="inline-flex items-center gap-1.5 leading-snug font-medium">
            <Info className="w-3.5 h-3.5 shrink-0 text-[var(--np-primary)]" aria-hidden="true" />
            <span>{t.noticeBar.text}</span>
          </p>
          <a
            href={OFFICIAL_URLS.helplineTel}
            className="hidden sm:inline-flex items-center gap-1.5 font-bold text-[var(--np-primary)] hover:text-[var(--np-primary-hover)] transition-colors shrink-0 rounded-full px-2 py-0.5"
          >
            <Phone className="w-3 h-3" aria-hidden="true" />
            <span>{t.noticeBar.helplinePrefix}</span>
            <span className="tabular-nums tracking-wide">{OFFICIAL_URLS.helplineNumber}</span>
          </a>
        </div>
      </div>

      {/* Main clean navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px] sm:h-[74px] gap-4">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="rounded-xl py-1 pr-2 inline-flex items-center cursor-pointer text-left"
            aria-label={`${t.brand.name} — ${t.nav.home}`}
          >
            <NyayaPathLogo
              variant="dark"
              name={t.brand.name}
              sub={t.brand.sub}
            />
          </button>

          {/* Centered clean horizontal navigation */}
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
                  className={`relative px-4 py-2 text-[0.9375rem] font-medium rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'text-[var(--np-primary)] font-semibold bg-[var(--np-primary-soft)]'
                      : 'text-[var(--np-ink)]/85 hover:text-[var(--np-primary)] hover:bg-[var(--np-bg-soft)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Clean sliding pill EN | HI toggle + mobile menu button */}
          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label={t.nav.langToggleLabel}
              className="relative inline-grid grid-cols-2 items-center rounded-full border border-[var(--np-primary)]/25 bg-[var(--np-bg-soft)] p-0.5 min-w-[92px]"
            >
              {/* Animated sliding indicator */}
              <span
                aria-hidden="true"
                className="absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-full bg-[var(--np-primary)] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: lang === 'hi' ? 'translateX(calc(100% + 2px))' : 'translateX(2px)',
                }}
              />
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={lang === 'en'}
                className={`relative z-10 px-3 py-1.5 min-h-[32px] text-xs font-bold rounded-full transition-colors duration-200 cursor-pointer ${
                  lang === 'en' ? 'text-white' : 'text-[var(--np-primary-deep)]'
                }`}
              >
                {t.nav.langEn}
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('hi')}
                aria-pressed={lang === 'hi'}
                className={`relative z-10 px-3 py-1.5 min-h-[32px] text-xs font-bold rounded-full transition-colors duration-200 cursor-pointer ${
                  lang === 'hi' ? 'text-white' : 'text-[var(--np-primary-deep)]'
                }`}
              >
                {t.nav.langHi}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--np-border)] text-[var(--np-primary-deep)] hover:bg-[var(--np-bg-soft)] transition-colors cursor-pointer"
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
          className="lg:hidden border-t border-[var(--np-border)] bg-white page-enter"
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
                  className={`flex items-center min-h-[46px] px-4 text-left text-[0.96875rem] font-medium rounded-xl transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--np-primary-soft)] text-[var(--np-primary)] font-semibold'
                      : 'text-[var(--np-ink)] hover:text-[var(--np-primary)] hover:bg-[var(--np-bg-soft)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="mt-2 pt-3 border-t border-[var(--np-border)] px-1">
              <a
                href={OFFICIAL_URLS.helplineTel}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-[var(--np-primary-soft)] text-sm font-bold text-[var(--np-primary)]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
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
