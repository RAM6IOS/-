import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LanguageProvider } from './context/LanguageContext';
import type { PageRoute } from './data/atelierData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InquiryPage } from './pages/InquiryPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';

function parseHashRoute(): { page: PageRoute; sectionHash?: string } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { page: 'home' };

  const [routePart, sectionPart] = raw.split('/');
  const validPages: PageRoute[] = ['home', 'services', 'portfolio', 'about', 'inquiry', 'contact'];
  if (validPages.includes(routePart as PageRoute)) {
    return { page: routePart as PageRoute, sectionHash: sectionPart };
  }
  return { page: 'home' };
}

function AppShell() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute().page);
  const [inquiryService, setInquiryService] = useState<'embroidery' | 'sewing' | 'other'>('embroidery');
  const [pendingScrollTarget, setPendingScrollTarget] = useState<string | undefined>(
    () => parseHashRoute().sectionHash
  );

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setCurrentPage(parsed.page);
      setPendingScrollTarget(parsed.sectionHash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (pendingScrollTarget) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(pendingScrollTarget);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setPendingScrollTarget(undefined);
      }, 60);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentPage, pendingScrollTarget]);

  const navigate = (
    page: PageRoute,
    sectionHash?: string,
    serviceType?: 'embroidery' | 'sewing' | 'other'
  ) => {
    if (serviceType) {
      setInquiryService(serviceType);
    }
    const nextHash = sectionHash ? `#${page}/${sectionHash}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setCurrentPage(page);
    setPendingScrollTarget(sectionHash);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'services' && <ServicesPage onNavigate={navigate} />}
        {currentPage === 'portfolio' && <PortfolioPage />}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'inquiry' && <InquiryPage initialService={inquiryService} />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
