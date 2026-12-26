import { useState, useEffect, useCallback } from 'react';
import { content } from './data/content.js';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { ServicesSection } from './components/ServicesSection.jsx';
import { HumanSection } from './components/HumanSection.jsx';
import { OfficialHelpSection } from './components/OfficialHelpSection.jsx';
import { PathwayModal } from './components/PathwayModal.jsx';
import { Footer } from './components/Footer.jsx';

const STORAGE_KEY = 'nyayapath-lang';

function getInitialLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [activePathwayId, setActivePathwayId] = useState(null);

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

  const handleCloseModal = useCallback(() => {
    setActivePathwayId(null);
  }, []);

  const handleOpenDistricts = useCallback(() => {
    const target = document.getElementById('district-offices');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setActivePathwayId('districts');
  }, []);

  const activePathway = activePathwayId
    ? t.services.items.find((item) => item.id === activePathwayId) ?? null
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1F2933]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-[#173B66] focus:text-white focus:font-semibold focus:shadow-lg"
      >
        {t.skipToContent}
      </a>

      <Header t={t} lang={lang} onLanguageChange={setLang} />

      <main id="main-content" className="flex-1">
        <Hero t={t} onOpenDistricts={handleOpenDistricts} />
        <ServicesSection t={t} onSelectPathway={setActivePathwayId} />
        <HumanSection t={t} />
        <OfficialHelpSection t={t} />
      </main>

      <Footer t={t} />

      <PathwayModal item={activePathway} t={t} onClose={handleCloseModal} />
    </div>
  );
}
