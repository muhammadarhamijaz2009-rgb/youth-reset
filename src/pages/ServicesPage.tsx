import { ArrowRight, Check, CheckCircle2, ClipboardList, Compass, Minus } from 'lucide-react';
import { DecisionDisclaimer } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { PreparationChecklist } from '../components/PreparationChecklist';
import {
  DocumentsOverviewSection,
  PlanningTimelineSection,
} from '../components/StudyGuidesSections';
import { JOURNEY_STEPS, SCOPE_COMPARISON, SERVICES } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, enquiryPreset?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      <PageHeader
        eyebrow="Services · Germany Study Only"
        title="Focused support for German university admissions and student visas."
        description="YOUTH RESET handles Germany study pathways exclusively—bachelor’s, master’s, and Studienkolleg orientation plus student visa process guidance. We do not handle work, tourist, family reunion, or permanent residency visas."
      >
        <p className="text-sm font-medium text-white/80">
          Fees &amp; scope: <span className="font-semibold text-secondary-container">{SITE_CONFIG.pricingNote}</span>
        </p>
      </PageHeader>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] space-y-12 px-5 sm:px-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="rounded-2xl border border-outline-variant bg-surface p-7 shadow-card sm:p-10"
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
                  className="no-print inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}

          {/* Clear Scope Comparison */}
          <div className="grid gap-6 rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-8 md:grid-cols-2">
            <div>
              <h2 className="font-display text-lg font-bold text-ink">
                Included in our guidance
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {SCOPE_COMPARISON.included.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-outline-subtle pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <h2 className="font-display text-lg font-bold text-ink">
                Outside our scope
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {SCOPE_COMPARISON.notIncluded.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Minus
                      className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Printable Self-Guided Preparation Worksheet */}
          <PreparationChecklist />

          <DecisionDisclaimer />
        </div>
      </section>

      <PlanningTimelineSection />
      <DocumentsOverviewSection />

      {/* Process recap */}
      <section className="no-print border-t border-outline-subtle bg-surface-low/60 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            How every enquiry moves forward
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step) => (
              <li
                key={step.number}
                className="rounded-xl border border-outline-variant bg-surface p-5 shadow-card"
              >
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
