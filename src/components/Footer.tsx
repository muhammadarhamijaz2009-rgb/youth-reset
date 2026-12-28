import type { MouseEvent } from 'react';
import { ArrowUp, Clock, MapPin } from 'lucide-react';
import { buildEmailHref, buildWhatsAppHref, SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const EXPLORE_LINKS: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About YOUTH RESET' },
  { id: 'services', label: 'Services' },
  { id: 'stories', label: 'Student Stories' },
];

const GUIDANCE_LINKS: Array<{ id: PageRoute; label: string }> = [
  { id: 'resources', label: 'Blog & Resources' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'contact', label: 'Contact' },
  { id: 'book', label: 'Book a Consultation' },
];

const LEGAL_LINKS: Array<{ id: PageRoute; label: string }> = [
  { id: 'privacy', label: 'Privacy Policy (Draft)' },
  { id: 'terms', label: 'Terms and Conditions (Draft)' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (route: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-outline-subtle bg-surface-low text-ink">
      <div className="mx-auto max-w-[1200px] px-5 pb-28 pt-14 sm:px-8 sm:pb-24 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <a
              href="#/"
              onClick={handleLink('home')}
              className="font-display text-lg font-extrabold tracking-[0.04em] text-primary"
            >
              {SITE_CONFIG.businessName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
              {SITE_CONFIG.category}. Practical, plain-language support for students and families
              navigating applications and the visa process.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-ink-muted">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{SITE_CONFIG.location.city}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{SITE_CONFIG.availability.label} (response times may vary)</span>
              </div>
            </div>
          </div>

          {/* Explore links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-ink">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#/${link.id === 'home' ? '' : link.id}`}
                    onClick={handleLink(link.id)}
                    className="text-ink-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Guidance links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-ink">Guidance</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {GUIDANCE_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#/${link.id}`}
                    onClick={handleLink(link.id)}
                    className="text-ink-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact placeholders */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-sm font-semibold text-ink">Contact details</h2>
            <p className="mt-2 text-xs text-ink-muted">
              {SITE_CONFIG.contact.isPlaceholderEmail
                ? 'Demo placeholder email shown below until verified email, phone, and WhatsApp details are supplied before launch.'
                : 'Email us directly with your Germany study questions. Phone and WhatsApp slots activate once verified numbers are provided.'}
            </p>
            <dl className="mt-4 space-y-2 text-sm">
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  {SITE_CONFIG.contact.emailHref ? (
                    <a
                      href={SITE_CONFIG.contact.emailHref || buildEmailHref('Germany Study Question - YOUTH RESET')}
                      className="break-all font-medium text-primary underline-offset-4 transition-colors hover:text-primary-container hover:underline"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  ) : (
                    <span className="placeholder-token break-all text-ink-muted">
                      {SITE_CONFIG.contact.email}
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Phone</dt>
                <dd className="placeholder-token break-all text-ink-muted">
                  {SITE_CONFIG.contact.phoneHref ? (
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="font-sans font-medium text-primary hover:underline"
                    >
                      {SITE_CONFIG.contact.phone}
                    </a>
                  ) : (
                    SITE_CONFIG.contact.phone
                  )}
                </dd>
              </div>
              <div>
                <dt className="sr-only">WhatsApp</dt>
                <dd className="placeholder-token break-all text-ink-muted">
                  {buildWhatsAppHref('Assalam-o-Alaikum, I have a question about studying in Germany.') ? (
                    <a
                      href={buildWhatsAppHref('Assalam-o-Alaikum, I have a question about studying in Germany.')!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans font-medium text-primary hover:underline"
                    >
                      {SITE_CONFIG.contact.whatsapp}
                    </a>
                  ) : (
                    SITE_CONFIG.contact.whatsapp
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Legal disclaimer & bottom row */}
        <div className="mt-12 border-t border-outline-subtle pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <p className="max-w-4xl text-xs leading-relaxed text-ink-muted">
              {SITE_CONFIG.disclaimer.short}
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-xs font-semibold text-primary transition-colors hover:text-primary-container"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-ink-muted">
              © {new Date().getFullYear()} {SITE_CONFIG.copyrightOwner}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              {LEGAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#/${link.id}`}
                  onClick={handleLink(link.id)}
                  className="text-ink-muted underline-offset-4 transition-colors hover:text-primary hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
