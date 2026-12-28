import { Calendar, ExternalLink, FileText, GraduationCap, ShieldCheck, ArrowRight } from 'lucide-react';
import {
  DESTINATIONS_OVERVIEW,
  DOCUMENT_CATEGORIES,
  OFFICIAL_GERMAN_PORTALS,
  PARENT_PILLARS,
  PLANNING_TIMELINE,
  STUDY_FIELDS,
} from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

interface SectionNavProps {
  onNavigate: (route: PageRoute, enquiryPreset?: string) => void;
}

export function DestinationsOverviewSection({ onNavigate }: SectionNavProps) {
  return (
    <section
      id="destinations"
      className="scroll-mt-20 border-t border-outline-subtle bg-surface-low/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Visual feature banner anchored to Germany */}
        <figure className="mb-12 overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-card">
          <ResilientImage
            src={SITE_CONFIG.assets.germanyCampusImageUrl}
            alt={SITE_CONFIG.assets.germanyCampusImageAlt}
            fallbackVariant="advisory"
            fallbackCaption="Study pathways in Germany"
            loading="lazy"
            className="h-56 w-full object-cover sm:h-72 lg:h-80"
          />
          <figcaption className="flex flex-col gap-2 border-t border-outline-subtle bg-surface px-5 py-4 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <span className="font-medium text-ink">
              Focused exclusively on studying in Germany — bachelor’s, master’s, and Studienkolleg
              orientation.
            </span>
            <span>No work, tourist, or non-study visa services.</span>
          </figcaption>
        </figure>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
              Study pathways in Germany · Study only
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              German degree options we help you navigate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Always verify current eligibility rules, language criteria, and intake dates on
              official German university sites, DAAD, uni-assist, and official government portals.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('book', 'Germany university admission guidance')}
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-container md:self-auto"
          >
            <span>Ask about Germany study pathways</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS_OVERVIEW.map((dest) => (
            <article
              key={dest.id}
              className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-6 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-secondary">{dest.regionLabel}</span>
                  <GraduationCap className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">{dest.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{dest.overview}</p>
              </div>
              <p className="mt-5 border-t border-outline-subtle pt-3.5 text-xs font-medium text-ink-muted">
                <span className="text-ink">Official check: </span>
                {dest.officialDomainTip}
              </p>
            </article>
          ))}
        </div>

        {/* Common fields of study strip */}
        <div className="mt-12 rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
            Common German study areas
          </p>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {STUDY_FIELDS.map((field) => (
              <div key={field.id} className="border-t border-outline-subtle pt-3">
                <h3 className="font-display text-sm font-bold text-ink">{field.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{field.examples}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PlanningTimelineSection() {
  return (
    <section
      id="timeline"
      className="scroll-mt-20 border-t border-outline-subtle py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-secondary">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.12em]">
              Germany intake planning calendar
            </p>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            How early should you prepare for winter or summer intake?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            Every German university publishes its own official deadlines. This evergreen four-phase
            rhythm helps students avoid rushed applications or visa research.
          </p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PLANNING_TIMELINE.map((item) => (
            <li
              key={item.phase}
              className="flex flex-col rounded-2xl border border-outline-variant bg-surface p-6 shadow-card"
            >
              <span className="font-mono text-xs font-semibold text-primary">{item.phase}</span>
              <p className="mt-1 text-xs font-semibold text-secondary">{item.windowLabel}</p>
              <h3 className="mt-3 font-display text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
              <ul className="mt-5 space-y-2 border-t border-outline-subtle pt-4 text-xs leading-relaxed text-ink-muted">
                {item.tasks.map((task, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DocumentsOverviewSection() {
  return (
    <section
      id="documents"
      className="scroll-mt-20 border-t border-outline-subtle bg-surface-low/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-secondary">
            <FileText className="h-4 w-4" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.12em]">
              Germany study document guide
            </p>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Document categories for German admissions &amp; study visas
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            Exact requirements differ by German university and official embassy checklist. Never
            upload passports, CNIC, or blocked account records on this website.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DOCUMENT_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="flex flex-col rounded-2xl border border-outline-variant bg-surface p-6 shadow-card"
            >
              <p className="text-xs font-semibold text-secondary">{category.stage}</p>
              <h3 className="mt-2 font-display text-lg font-bold text-ink">{category.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{category.summary}</p>
              <ul className="mt-5 space-y-2 border-t border-outline-subtle pt-4 text-xs leading-relaxed text-ink-muted">
                {category.examples.map((ex, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          {/* Safety card with verified external links */}
          <article className="flex flex-col justify-between rounded-2xl border border-dashed border-outline bg-surface p-6">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">
                Official German sources to verify
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                External official websites (unaffiliated with YOUTH RESET). Always verify current
                blocked account amounts, fees, and rules directly:
              </p>
              <ul className="mt-3.5 space-y-2 text-xs">
                {OFFICIAL_GERMAN_PORTALS.map((portal) => (
                  <li key={portal.id}>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 transition-colors hover:text-primary-container hover:underline"
                    >
                      <span>{portal.name}</span>
                      <span className="font-mono text-[11px] font-normal text-ink-muted">
                        ({portal.domain})
                      </span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 border-t border-outline-subtle pt-3 text-xs font-semibold text-secondary">
              Never share passport scans on public web forms.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function ForFamiliesSection({ onNavigate }: SectionNavProps) {
  return (
    <section
      id="families"
      className="scroll-mt-20 border-t border-outline-subtle py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <figure className="overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-elevated">
            <ResilientImage
              src={SITE_CONFIG.assets.familyImageUrl}
              alt={SITE_CONFIG.assets.familyImageAlt}
              fallbackVariant="advisory"
              fallbackCaption="Students and parents planning together"
              loading="lazy"
              className="h-[280px] w-full object-cover object-center sm:h-[360px]"
            />
            <figcaption className="border-t border-outline-subtle bg-surface px-5 py-3.5 text-xs text-ink-muted">
              Calm family conversations help students compare German degree pathways clearly.
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
            For parents &amp; families
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Clear enough for the whole family to follow together
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            Planning higher education in Germany involves shared decisions at home. We keep every
            step transparent—strictly focused on study admissions and student visa preparation.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {PARENT_PILLARS.map((pillar) => (
              <div key={pillar.title} className="border-t border-outline-subtle pt-3.5">
                <h3 className="font-display text-sm font-bold text-ink">{pillar.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('book', 'Both German admissions & student visa')}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
            >
              <span>Request a family enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faqs')}
              className="rounded-lg border border-outline-variant bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              Read parent FAQs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
