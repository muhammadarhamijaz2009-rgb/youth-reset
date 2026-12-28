import { ArrowRight, CheckCircle2, ClipboardList, Compass } from 'lucide-react';
import { DecisionDisclaimer } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { JOURNEY_STEPS, SERVICES } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, enquiryPreset?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      <PageHeader
        eyebrow="Services"
        title="Focused support for admissions and the visa process."
        description="YOUTH RESET concentrates on two clear areas of guidance. We do not add unconfirmed services such as legal representation, guaranteed placements, or document translation."
      >
        <p className="text-sm font-medium text-ink-muted">
          Fees &amp; scope: <span className="text-ink">{SITE_CONFIG.pricingNote}</span>
        </p>
      </PageHeader>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] space-y-12 px-5 sm:px-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="rounded-2xl border border-outline-variant bg-surface p-7 shadow-[var(--shadow-card)] sm:p-10"
            >
              <div className="flex flex-col gap-4 border-b border-outline-subtle pb-6 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 text-secondary">
                    {service.id === 'admissions' ? (
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <ClipboardList className="h-5 w-5" aria-hidden="true" />
                    )}
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                      Service {service.indexLabel}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                  <p className="mt-2 text-sm text-ink-muted">{service.audienceNote}</p>
                </div>

                <div className="shrink-0 rounded-xl border border-outline-subtle bg-surface-low px-4 py-3 text-sm">
                  <p className="text-xs font-medium text-ink-muted">Pricing</p>
                  <p className="mt-0.5 font-display font-semibold text-ink">
                    {service.pricingLabel}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    Support offered
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                    {service.supportItems.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    What students may prepare
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                    {service.prepareItems.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 rounded-xl border border-outline-subtle bg-surface-low/80 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
                  <span className="font-semibold text-ink">Next step: </span>
                  {service.nextStepNote}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('book', service.enquiryValue)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}

          <DecisionDisclaimer />
        </div>
      </section>

      {/* Process recap */}
      <section className="border-t border-outline-subtle bg-surface-low/60 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            How every enquiry moves forward
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step) => (
              <li key={step.number} className="rounded-xl border border-outline-variant bg-surface p-5">
                <span className="font-mono text-xs font-semibold text-primary">{step.number}</span>
                <h3 className="mt-2 font-display text-base font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
