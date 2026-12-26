import { useState, useEffect, useCallback } from 'react';
import { content } from './data/content.js';
import servicesData from './data/services.json';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { ServicesSection } from './components/ServicesSection.jsx';
import { DemoJourneysStrip } from './components/DemoJourneysStrip.jsx';
import { HumanSection } from './components/HumanSection.jsx';
import { OfficialHelpSection } from './components/OfficialHelpSection.jsx';
import { Footer } from './components/Footer.jsx';
import { EligibilityPage } from './pages/EligibilityPage.jsx';
import { DistrictsPage } from './pages/DistrictsPage.jsx';
import { DocumentsPage } from './pages/DocumentsPage.jsx';
import { OfficialHelpPage } from './pages/OfficialHelpPage.jsx';
import { KnowledgePage } from './pages/KnowledgePage.jsx';

const STORAGE_KEY = 'nyayapath-lang';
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
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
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

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang, t.metaTitle]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash();
      setRoute(next);
      // Scroll to section anchor on homepage if hash points to a section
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
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1F2933]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-[#173B66] focus:text-white focus:font-semibold focus:shadow-lg"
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
        {route === 'home' && (
          <>
            <Hero
              t={t}
              onExplore={() => navigate('eligibility')}
              onOpenDistricts={() => navigate('districts')}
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
      </main>

      <Footer t={t} onNavigate={navigate} />
    </div>
  );
}
