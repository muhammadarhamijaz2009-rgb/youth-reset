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
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms and Conditions' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (route: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-white/10 bg-primary text-on-primary">
      <div className="mx-auto max-w-[1200px] px-5 pb-28 pt-14 sm:px-8 sm:pb-24 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <a
              href="#/"
              onClick={handleLink('home')}
              className="font-display text-lg font-extrabold tracking-[0.04em] text-on-primary transition-colors hover:text-secondary-container"
            >
              {SITE_CONFIG.businessName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              {SITE_CONFIG.category}. Practical, plain-language support for students and families
              navigating German applications and the student visa process.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-white/80">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-secondary-container" aria-hidden="true" />
                <span>{SITE_CONFIG.location.city}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary-container" aria-hidden="true" />
                <span>{SITE_CONFIG.availability.label} (response times may vary)</span>
              </div>
            </div>
          </div>

          {/* Explore links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-on-primary">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#/${link.id === 'home' ? '' : link.id}`}
                    onClick={handleLink(link.id)}
                    className="text-white/75 transition-colors hover:text-secondary-container"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Guidance links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-on-primary">Guidance</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {GUIDANCE_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#/${link.id}`}
                    onClick={handleLink(link.id)}
                    className="text-white/75 transition-colors hover:text-secondary-container"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & social links */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-sm font-semibold text-on-primary">Contact details</h2>
            <p className="mt-2 text-xs leading-relaxed text-white/70">
              Reach out directly on email, phone, WhatsApp, or follow {SITE_CONFIG.businessName}{' '}
              for Germany study updates.
            </p>
            <dl className="mt-4 space-y-2 text-sm">
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  {SITE_CONFIG.contact.emailHref ? (
                    <a
                      href={SITE_CONFIG.contact.emailHref || buildEmailHref('Germany Study Question - YOUTH RESET')}
                      className="break-all font-medium text-secondary-container underline-offset-4 transition-colors hover:text-white hover:underline"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  ) : (
                    <span className="break-all text-white/75">{SITE_CONFIG.contact.email}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Phone</dt>
                <dd className="break-all text-white/80">
                  {SITE_CONFIG.contact.phoneHref ? (
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="font-medium text-white transition-colors hover:text-secondary-container hover:underline"
                    >
                      Phone: {SITE_CONFIG.contact.phone}
                    </a>
                  ) : (
                    SITE_CONFIG.contact.phone
                  )}
                </dd>
              </div>
              <div>
                <dt className="sr-only">WhatsApp</dt>
                <dd className="break-all text-white/80">
                  {buildWhatsAppHref('Assalam-o-Alaikum, I have a question about studying in Germany.') ? (
                    <a
                      href={buildWhatsAppHref('Assalam-o-Alaikum, I have a question about studying in Germany.')!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-secondary-container transition-colors hover:text-white hover:underline"
                    >
                      WhatsApp: {SITE_CONFIG.contact.whatsapp}
                    </a>
                  ) : (
                    SITE_CONFIG.contact.whatsapp
                  )}
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-3.5 text-xs">
              {SITE_CONFIG.social.instagramHref && (
                <a
                  href={SITE_CONFIG.social.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 transition-colors hover:text-secondary-container hover:underline"
                >
                  Instagram
                </a>
              )}
              {SITE_CONFIG.social.facebookHref && (
                <a
                  href={SITE_CONFIG.social.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 transition-colors hover:text-secondary-container hover:underline"
                >
                  Facebook
                </a>
              )}
              {SITE_CONFIG.social.youtubeHref && (
                <a
                  href={SITE_CONFIG.social.youtubeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 transition-colors hover:text-secondary-container hover:underline"
                >
                  YouTube
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Legal disclaimer & bottom row */}
        <div className="mt-12 border-t border-white/15 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <p className="max-w-4xl text-xs leading-relaxed text-white/70">
              {SITE_CONFIG.disclaimer.short}
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap text-xs font-semibold text-secondary-container transition-colors hover:text-white"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/70">
              © {new Date().getFullYear()} {SITE_CONFIG.copyrightOwner}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              {LEGAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#/${link.id}`}
                  onClick={handleLink(link.id)}
                  className="text-white/75 underline-offset-4 transition-colors hover:text-secondary-container hover:underline"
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
