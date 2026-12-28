import { useCallback, useEffect, useState } from 'react';
import { AskAssistantWidget } from './components/AskAssistantWidget';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ROUTES } from './data/content';
import { AboutPage } from './pages/AboutPage';
import { BookConsultationPage } from './pages/BookConsultationPage';
import { ContactPage } from './pages/ContactPage';
import { FaqsPage } from './pages/FaqsPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ServicesPage } from './pages/ServicesPage';
import { StoriesPage } from './pages/StoriesPage';
import type { PageRoute } from './types';

function parseRouteFromHash(): PageRoute {
  const cleaned = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  const matched = ROUTES.find((route) => route.id === cleaned);
  return matched ? matched.id : 'home';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [enquiryPreset, setEnquiryPreset] = useState<string | undefined>(undefined);

  const navigate = useCallback((route: PageRoute, preset?: string) => {
    setEnquiryPreset(preset);
    setCurrentRoute(route);
    const targetHash = route === 'home' ? '#/' : `#/${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const meta = ROUTES.find((r) => r.id === currentRoute) || ROUTES[0];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', meta.title);
    }
    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header currentRoute={currentRoute} onNavigate={(route) => navigate(route)} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {currentRoute === 'home' && <HomePage onNavigate={navigate} />}
        {currentRoute === 'about' && <AboutPage onNavigate={(route) => navigate(route)} />}
        {currentRoute === 'services' && <ServicesPage onNavigate={navigate} />}
        {currentRoute === 'stories' && <StoriesPage onNavigate={(route) => navigate(route)} />}
        {currentRoute === 'resources' && <ResourcesPage onNavigate={(route) => navigate(route)} />}
        {currentRoute === 'faqs' && <FaqsPage onNavigate={(route) => navigate(route)} />}
        {currentRoute === 'contact' && <ContactPage onNavigate={(route) => navigate(route)} />}
        {currentRoute === 'book' && (
          <BookConsultationPage
            initialEnquiryType={enquiryPreset}
            onNavigate={(route) => navigate(route)}
          />
        )}
        {currentRoute === 'privacy' && (
          <LegalPage variant="privacy" onNavigate={(route) => navigate(route)} />
        )}
        {currentRoute === 'terms' && (
          <LegalPage variant="terms" onNavigate={(route) => navigate(route)} />
        )}
      </main>

      <Footer onNavigate={(route) => navigate(route)} />

      <AskAssistantWidget onNavigate={(route) => navigate(route)} />
    </div>
  );
}
