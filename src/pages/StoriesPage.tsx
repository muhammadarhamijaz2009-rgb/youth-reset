import { ArrowRight, CheckSquare, MessageSquareQuote, Star, StarOff } from 'lucide-react';
import { DecisionDisclaimer, PlaceholderNotice } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { DEMO_REVIEW_PREVIEWS, STORY_PLACEHOLDERS } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

interface StoriesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function StoriesPage({ onNavigate }: StoriesPageProps) {
  return (
    <div>
      <PageHeader
        eyebrow="Student Stories & Testimonials"
        title="Ready for genuine, approved reflections."
        description="This page is structured to showcase verified feedback from students and families once approved quotes and a confirmed review source are provided."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          {/* Rating readiness block */}
          <div className="rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-8">
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <div className="flex items-center gap-2.5 text-secondary">
                  <StarOff className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.12em]">
                    Verified rating status
                  </p>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                  No verified star rating published yet
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                  A five-star rating was requested during planning, but no review source or verified
                  rating count has been supplied. To stay transparent, no numerical score or review
                  count is presented as fact until verified data is connected.
                </p>
              </div>
              <div className="rounded-xl border border-dashed border-outline bg-surface-low p-4 md:col-span-4">
                <p className="text-xs font-semibold text-ink">Ready to populate</p>
                <p className="placeholder-token mt-1.5 text-xs text-ink-muted">
                  [ADD VERIFIED RATING SOURCE &amp; COUNT]
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  Ready to activate as soon as a verified review source and count are provided.
                </p>
              </div>
            </div>
          </div>

          <PlaceholderNotice
            className="mt-8"
            title="Illustrative demo layout below — replace before live launch"
            description="These sample 5-star review cards show how genuine feedback will look once published. They are NOT real student quotes or verified ratings—replace them only with approved quotes and written contributor permission."
          />

          {/* Three polished illustrative demo 5-star review cards */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {DEMO_REVIEW_PREVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-6 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="inline-flex items-center gap-0.5"
                      aria-label="5-star demo layout preview"
                    >
                      {Array.from({ length: review.stars }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-accent text-accent"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="rounded bg-secondary-soft px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-secondary">
                      Demo sample
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink">{review.quote}</p>
                </div>
                <div className="mt-6 border-t border-outline-subtle pt-4">
                  <p className="font-display text-sm font-bold text-ink">{review.authorLabel}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{review.context}</p>
                  <p className="mt-2 text-[11px] font-medium text-secondary">{review.note}</p>
                </div>
              </article>
            ))}
          </div>

          <h2 className="mt-14 font-display text-xl font-bold text-ink">
            What to supply for each real testimonial
          </h2>

          {/* Three reserved placeholder checklists */}
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {STORY_PLACEHOLDERS.map((slot) => (
              <article
                key={slot.id}
                className="flex flex-col rounded-2xl border border-dashed border-outline bg-surface p-6"
              >
                <div className="flex items-center justify-between gap-2 text-ink-muted">
                  <span className="text-xs font-semibold">{slot.slotLabel}</span>
                  <MessageSquareQuote className="h-4 w-4 text-secondary" aria-hidden="true" />
                </div>

                <h3 className="placeholder-token mt-5 text-sm font-semibold text-primary">
                  {slot.promptTitle}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  {slot.promptNote}
                </p>

                <div className="mt-6 border-t border-outline-subtle pt-4">
                  <p className="text-xs font-semibold text-ink">Details to supply before launch</p>
                  <ul className="mt-2.5 space-y-2 text-xs text-ink-muted">
                    {slot.fieldsToAdd.map((field, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckSquare
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{field}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <DecisionDisclaimer compact className="mt-12" />

          <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-outline-variant bg-surface-low/80 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                Would you like to share feedback or start an enquiry?
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                {SITE_CONFIG.availability.label}. Contact details are managed on our Contact page.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg border border-outline-variant bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                Go to Contact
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
