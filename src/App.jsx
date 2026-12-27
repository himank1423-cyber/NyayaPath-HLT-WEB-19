import { useState, useEffect, useCallback } from 'react';
import { content } from './data/content.js';
import { DEFAULT_THEME_ID, getThemeById } from './data/themes.js';
import servicesData from './data/services.json';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { ServicesSection } from './components/ServicesSection.jsx';
import { DemoJourneysStrip } from './components/DemoJourneysStrip.jsx';
import { HumanSection } from './components/HumanSection.jsx';
import { OfficialHelpSection } from './components/OfficialHelpSection.jsx';
import { Footer } from './components/Footer.jsx';
import { ThemePicker } from './components/ThemePicker.jsx';
import { EligibilityPage } from './pages/EligibilityPage.jsx';
import { DistrictsPage } from './pages/DistrictsPage.jsx';
import { DocumentsPage } from './pages/DocumentsPage.jsx';
import { OfficialHelpPage } from './pages/OfficialHelpPage.jsx';
import { KnowledgePage } from './pages/KnowledgePage.jsx';

const LANG_STORAGE_KEY = 'nyayapath-lang';
const THEME_STORAGE_KEY = 'nyayapath-theme-v3';
const VALID_ROUTES = new Set([
  'home',
  'eligibility',
  'districts',
  'documents',
  'official-help',
  'knowledge',
]);

function getInitialLang() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved) return getThemeById(saved).id;
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_THEME_ID;
}

function parseRouteFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  if (!raw || raw === 'home' || raw === 'services' || raw === 'guidance' || raw === 'about' || raw === 'demos') {
    return 'home';
  }
  return VALID_ROUTES.has(raw) ? raw : 'home';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [themeId, setThemeId] = useState(getInitialTheme);
  const [route, setRoute] = useState(parseRouteFromHash);
  const [journey, setJourney] = useState({
    problemId: '',
    districtId: '',
    categories: [],
    incomeStatus: '',
    hasActiveMatter: '',
    helpType: 'free-legal-aid',
    demoLabel: null,
  });

  const t = content[lang] ?? content.en;

  // Sync active theme tokens to :root
  useEffect(() => {
    const theme = getThemeById(themeId);
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme.vars['--np-primary']);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    } catch {
      // Ignore storage access errors
    }
  }, [themeId]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang, t.metaTitle]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash();
      setRoute(next);
      const anchorId = window.location.hash.replace(/^#\/?/, '');
      if (next === 'home' && ['services', 'guidance', 'about', 'demos'].includes(anchorId)) {
        window.requestAnimationFrame(() => {
          document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((targetRoute) => {
    if (targetRoute === 'about') {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const clean = VALID_ROUTES.has(targetRoute) ? targetRoute : 'home';
    const hash = clean === 'home' ? '#/' : `#/${clean}`;
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setRoute(clean);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLoadDemo = useCallback(
    (demoId, targetRoute = 'eligibility') => {
      const demo = servicesData.demoJourneys.find((d) => d.id === demoId);
      if (!demo) return;
      setJourney({
        problemId: demo.problemId,
        districtId: demo.districtId,
        categories: [...demo.categories],
        incomeStatus: demo.incomeStatus,
        hasActiveMatter: demo.hasActiveMatter,
        helpType: demo.helpType,
        demoLabel:
          lang === 'hi'
            ? `${demo.nameHi} (${demo.districtLabelHi}) — ${demo.problemLabelHi}`
            : `${demo.name} (${demo.districtLabel}) — ${demo.problemLabel}`,
      });
      navigate(targetRoute);
    },
    [lang, navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--np-bg)] text-[var(--np-ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[var(--np-primary)] focus:text-white focus:font-semibold focus:shadow-lg"
      >
        {t.skipToContent}
      </a>

      <Header
        t={t}
        lang={lang}
        currentRoute={route}
        onNavigate={navigate}
        onLanguageChange={setLang}
      />

      <main id="main-content" className="flex-1">
        <div key={route} className="page-enter">
          {route === 'home' && (
            <>
              <Hero
                t={t}
                onExplore={() => navigate('eligibility')}
                onSelectAction={(id) => navigate(id)}
              />
              <ServicesSection
                t={t}
                onSelectPathway={(id) => navigate(id)}
              />
              <DemoJourneysStrip lang={lang} onLoadDemo={handleLoadDemo} />
              <HumanSection t={t} />
              <OfficialHelpSection t={t} />
            </>
          )}

          {route === 'eligibility' && (
            <EligibilityPage
              lang={lang}
              journey={journey}
              setJourney={setJourney}
              onNavigate={navigate}
              onLoadDemo={handleLoadDemo}
            />
          )}

          {route === 'districts' && (
            <DistrictsPage
              lang={lang}
              journey={journey}
              setJourney={setJourney}
              onNavigate={navigate}
            />
          )}

          {route === 'documents' && (
            <DocumentsPage
              lang={lang}
              journey={journey}
              setJourney={setJourney}
              onNavigate={navigate}
            />
          )}

          {route === 'official-help' && (
            <OfficialHelpPage lang={lang} onNavigate={navigate} />
          )}

          {route === 'knowledge' && (
            <KnowledgePage lang={lang} onNavigate={navigate} />
          )}
        </div>
      </main>

      <Footer t={t} onNavigate={navigate} />

      <ThemePicker
        themeId={themeId}
        onChangeTheme={setThemeId}
        lang={lang}
      />
    </div>
  );
}
