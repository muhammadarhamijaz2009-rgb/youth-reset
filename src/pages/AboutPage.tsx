import { ArrowRight, Clock, MapPin, UserSquare2 } from 'lucide-react';
import { DecisionDisclaimer, PlaceholderNotice } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { PRINCIPLES, TEAM_PLACEHOLDERS } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <PageHeader
        eyebrow="About YOUTH RESET"
        title="Making university admissions and visa preparation easier to understand."
        description={SITE_CONFIG.shortDescription}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Based in {SITE_CONFIG.location.city}</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>{SITE_CONFIG.availability.label}</span>
          </span>
        </div>
      </PageHeader>

      {/* Editorial consultation office banner */}
      <section className="mx-auto max-w-[1200px] px-5 pt-12 sm:px-8 sm:pt-16">
        <figure className="overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-elevated">
          <ResilientImage
            src={SITE_CONFIG.assets.consultationOfficeImageUrl}
            alt={SITE_CONFIG.assets.consultationOfficeImageAlt}
            fallbackVariant="advisory"
            fallbackCaption="Calm, focused consultation environment"
            className="h-60 w-full object-cover sm:h-80 lg:h-96"
          />
          <figcaption className="flex flex-col gap-1 border-t border-outline-subtle bg-surface px-5 py-3.5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <span className="font-medium text-ink">
              A calm, organized setting designed for focused Germany study planning.
            </span>
            <span>Illustrative consultation space preview.</span>
          </figcaption>
        </figure>
      </section>

      {/* Purpose & principles */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
                Our approach
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
                Steady guidance built around honest boundaries
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Deciding where to apply and understanding what each official stage expects can feel
                uncertain—especially when students and family members are navigating the process for
                the first time.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                YOUTH RESET exists to bring calm structure to those conversations: clarifying what
                needs attention, organizing practical next steps, and being upfront about what
                universities and government authorities decide independently.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-1 lg:col-span-7">
              {PRINCIPLES.map((principle, index) => (
                <div
                  key={principle.title}
                  className="rounded-2xl border border-outline-variant bg-surface p-6 sm:p-7"
                >
                  <span className="font-mono text-xs font-semibold text-secondary">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <DecisionDisclaimer className="mt-14" />
        </div>
      </section>

      {/* Team placeholder section */}
      <section className="border-t border-outline-subtle bg-surface-low/60 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
              People behind YOUTH RESET
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
              Team profiles ready to add
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              No advisor names, bios, or credentials have been published yet. Replace these slots
              with verified team information before launch.
            </p>
          </div>

          <PlaceholderNotice
            className="mt-6"
            title="Editable placeholder section"
            description="No invented team names, qualifications, institutional affiliations, or partner logos are displayed here. Replace these slots with verified team bios and approved portraits before launch."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TEAM_PLACEHOLDERS.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-dashed border-outline bg-surface p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-low text-ink-muted">
                  <UserSquare2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="placeholder-token mt-5 text-sm font-semibold text-primary">
                  {member.roleSlot}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {member.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start gap-4 border-t border-outline-subtle pt-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-ink">
                Have questions before getting started?
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Explore our services or send a short consultation request anytime.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="rounded-lg border border-outline-variant bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                Explore services
              </button>
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
              >
                <span>Request a consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
