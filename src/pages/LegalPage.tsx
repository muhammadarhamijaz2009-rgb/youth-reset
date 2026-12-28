import { PlaceholderNotice } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { PRIVACY_SECTIONS, TERMS_SECTIONS } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

interface LegalPageProps {
  variant: 'privacy' | 'terms';
  onNavigate: (route: PageRoute) => void;
}

export function LegalPage({ variant, onNavigate }: LegalPageProps) {
  const isPrivacy = variant === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <PageHeader
        eyebrow={isPrivacy ? 'Privacy Policy · Draft' : 'Terms and Conditions · Draft'}
        title={isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
        description={SITE_CONFIG.legalReviewNote}
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1100px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
          {/* Anchor navigation */}
          <aside aria-label="Document sections" className="lg:col-span-4">
            <div className="sticky top-24 rounded-xl border border-outline-variant bg-surface p-5">
              <h2 className="font-display text-sm font-bold text-ink">On this page</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className="text-left text-ink-muted transition-colors hover:text-primary"
                    >
                      {section.title}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-outline-subtle pt-4 text-xs">
                <button
                  type="button"
                  onClick={() => onNavigate(isPrivacy ? 'terms' : 'privacy')}
                  className="font-semibold text-primary hover:underline"
                >
                  View {isPrivacy ? 'Terms and Conditions' : 'Privacy Policy'} draft
                </button>
              </div>
            </div>
          </aside>

          {/* Main readable outline */}
          <div className="max-w-[720px] space-y-8 lg:col-span-8">
            <PlaceholderNotice
              title="Business and legal review required before publication"
              description="No legal entity name, jurisdiction, governing law, retention window, or verified contact detail has been invented here. Have a qualified legal advisor review and finalize this document prior to launch."
            />

            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-b border-outline-subtle pb-8 last:border-b-0"
              >
                <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-[0.95rem] leading-relaxed text-ink-muted">
                  {section.paragraphs.map((paragraph, idx) => {
                    const isPlaceholder = paragraph.startsWith('[') && paragraph.endsWith(']');
                    return (
                      <p
                        key={idx}
                        className={
                          isPlaceholder
                            ? 'placeholder-token rounded-lg border border-dashed border-outline bg-surface-low px-4 py-3 text-xs font-medium text-ink'
                            : undefined
                        }
                      >
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
                {section.reviewNote && (
                  <p className="placeholder-token mt-4 inline-block rounded-md bg-secondary-soft px-3 py-1.5 text-xs font-medium text-secondary">
                    {section.reviewNote}
                  </p>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
