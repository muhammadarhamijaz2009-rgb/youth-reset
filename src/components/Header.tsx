import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { HEADER_NAV_ROUTES } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-surface/95 backdrop-blur-sm transition-shadow duration-150 ${
        scrolled
          ? 'border-outline-variant shadow-[0_8px_24px_-16px_rgba(11,31,58,0.22)]'
          : 'border-outline-subtle'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Clean single-element brand wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex shrink-0 items-center whitespace-nowrap font-display text-lg font-extrabold tracking-[0.04em] text-primary transition-colors hover:text-primary-container"
          aria-label={`${SITE_CONFIG.businessName} Home`}
        >
          {SITE_CONFIG.businessName}
        </a>

        {/* Zone 2: Primary single-line navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {HEADER_NAV_ROUTES.map((item) => {
            const isActive = currentRoute === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-secondary-container'
                    : 'text-ink-muted hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action CTA + mobile trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#/book"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('book');
            }}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container sm:inline-flex"
          >
            <span>Book a consultation</span>
            <ArrowRight className="h-4 w-4 text-secondary-container" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant bg-surface text-ink transition-colors hover:bg-surface-low lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-outline-subtle bg-surface px-5 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1200px] flex-col gap-1">
            {[
              { id: 'home' as PageRoute, label: 'Home' },
              { id: 'about' as PageRoute, label: 'About YOUTH RESET' },
              { id: 'services' as PageRoute, label: 'Services' },
              { id: 'stories' as PageRoute, label: 'Student Stories' },
              { id: 'resources' as PageRoute, label: 'Blog & Resources' },
              { id: 'faqs' as PageRoute, label: 'FAQs' },
              { id: 'contact' as PageRoute, label: 'Contact' },
            ].map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={`#/${item.id === 'home' ? '' : item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-primary-soft font-semibold text-primary'
                      : 'font-medium text-ink hover:bg-surface-low'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  )}
                </a>
              );
            })}

            <div className="mt-4 border-t border-outline-subtle pt-4">
              <a
                href="#/book"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('book');
                }}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
              >
                <span>Book a consultation</span>
                <ArrowRight className="h-4 w-4 text-secondary-container" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
