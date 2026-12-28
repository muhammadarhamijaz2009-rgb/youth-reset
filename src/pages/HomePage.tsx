import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Compass,
  MapPin,
  MessageSquareQuote,
  Users,
} from 'lucide-react';
import { ArticleModal } from '../components/ArticleModal';
import { FaqAccordion } from '../components/FaqAccordion';
import { DecisionDisclaimer } from '../components/NoticeBlocks';
import { ResilientImage } from '../components/ResilientImage';
import { ARTICLES, FAQS, JOURNEY_STEPS, SERVICES } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import type { ArticleItem, PageRoute } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute, enquiryPreset?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const featuredArticle = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  const secondaryArticles = ARTICLES.filter((a) => a.id !== featuredArticle.id).slice(0, 2);
  const previewFaqs = FAQS.slice(0, 4);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-canvas pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-secondary">
              {SITE_CONFIG.category} · {SITE_CONFIG.location.city}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-ink">
              Clear guidance for university admissions and the visa process.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {SITE_CONFIG.shortDescription}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
              >
                <span>Request a consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                <span>Explore services</span>
              </button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-outline-subtle pt-6 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{SITE_CONFIG.location.city}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{SITE_CONFIG.availability.shortLabel}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-[var(--shadow-elevated)]">
              <ResilientImage
                src={SITE_CONFIG.assets.heroImageUrl}
                alt={SITE_CONFIG.assets.heroImageAlt}
                fallbackVariant="advisory"
                fallbackCaption="Clear, calm advising for students and families"
                className="h-[300px] w-full object-cover sm:h-[400px] lg:h-[440px]"
              />
              <div className="border-t border-outline-subtle bg-surface px-5 py-4 sm:px-6">
                <p className="text-sm font-medium text-ink">
                  Practical steps—never promises of admission or visa approval.
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Response times may vary. Enquiries are welcome 24 hours a day, seven days a week.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Verified Trust Strip */}
      <section className="border-y border-outline-subtle bg-surface-low/70 py-10">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 sm:px-8 md:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <Compass className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-display text-sm font-semibold text-ink">Focused on two core areas</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                University admission guidance and visa process support—nothing overstated.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-display text-sm font-semibold text-ink">Students and families welcome</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Built so prospective students and family members can understand the same steps clearly.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-display text-sm font-semibold text-ink">Open for enquiries 24/7</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Reach out whenever questions come up; replies are not promised as instant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Overview */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
                How we help
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Two focused areas of guidance
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-container md:self-auto"
            >
              <span>View full service details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-7 shadow-[var(--shadow-card)] sm:p-8"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-outline-subtle pb-4">
                    <span className="font-mono text-sm font-semibold text-secondary">
                      {service.indexLabel}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {service.pricingLabel}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                    {service.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-ink">
                    {service.supportItems.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-outline-subtle pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('book', service.enquiryValue)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-container"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Four-Step Journey */}
      <section className="border-t border-outline-subtle bg-surface-low/50 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
              The process
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Step by step, at a pace that feels manageable
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              A straightforward structure designed to reduce confusion from your first question to
              submitting through official channels.
            </p>
          </div>

          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex flex-col border-t-2 border-outline-variant pt-5"
              >
                <span className="font-mono text-sm font-semibold text-primary">{step.number}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
                <p className="mt-4 text-xs font-medium text-secondary">{step.outcomeNote}</p>
              </li>
            ))}
          </ol>

          <DecisionDisclaimer className="mt-12" />
        </div>
      </section>

      {/* 5. Reviews & Stories Readiness */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="rounded-2xl border border-dashed border-outline bg-surface p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2.5 text-secondary">
                  <MessageSquareQuote className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.12em]">
                    Student stories &amp; feedback
                  </p>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
                  {SITE_CONFIG.reviews.statusHeading}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                  {SITE_CONFIG.reviews.statusNote}
                </p>
              </div>
              <div className="flex lg:col-span-4 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('stories')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface-low px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  <span>View testimonials layout</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Featured Guide & Companion Resources */}
      <section className="border-t border-outline-subtle bg-surface-low/50 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
                Practical guides
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Resources to help you prepare
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('resources')}
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-container md:self-auto"
            >
              <span>Browse all resources</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Featured card */}
            <article className="flex flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-[var(--shadow-card)] lg:col-span-7">
              {featuredArticle.image && (
                <ResilientImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt || featuredArticle.title}
                  fallbackVariant="planner"
                  fallbackCaption="Organized planning checklist"
                  loading="lazy"
                  className="h-56 w-full border-b border-outline-subtle object-cover sm:h-64"
                />
              )}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="text-xs font-medium text-secondary">
                  {featuredArticle.category} · {featuredArticle.readingTime}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                  {featuredArticle.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  {featuredArticle.summary}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-container"
                >
                  <span>Read guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Companion articles */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {secondaryArticles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-1 flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-6 shadow-[var(--shadow-card)]"
                >
                  <div>
                    <p className="text-xs font-medium text-secondary">
                      {article.category} · {article.readingTime}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {article.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-container"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Preview */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
                Common questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
                Straightforward answers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('faqs')}
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-container sm:self-auto"
            >
              <span>See all FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8">
            <FaqAccordion items={previewFaqs} defaultOpenId={previewFaqs[0]?.id} />
          </div>
        </div>
      </section>

      {/* 8. Final CTA Band */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="yr-gradient-band mx-auto max-w-[1200px] rounded-2xl px-6 py-12 text-on-primary sm:px-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-container">
                Ready to start?
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-on-primary sm:text-4xl">
                Bring your questions. We will help map the next steps.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-on-primary/85 sm:text-base">
                Send a short consultation request anytime—24 hours a day, seven days a week. No
                sensitive identity documents are requested on this website.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-surface px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-low"
              >
                <span>Request a consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-on-primary/35 px-6 py-3.5 text-sm font-semibold text-on-primary transition-colors hover:bg-on-primary/10"
              >
                <span>Contact details</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onNavigate={onNavigate}
      />
    </div>
  );
}
