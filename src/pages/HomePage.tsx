import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Compass,
  MapPin,
  MessageSquareQuote,
  Minus,
  Star,
  Users,
} from 'lucide-react';
import { ArticleModal } from '../components/ArticleModal';
import { FaqAccordion } from '../components/FaqAccordion';
import { DecisionDisclaimer } from '../components/NoticeBlocks';
import { ReadinessSelfCheck } from '../components/ReadinessSelfCheck';
import { ResilientImage } from '../components/ResilientImage';
import {
  DestinationsOverviewSection,
  DocumentsOverviewSection,
  ForFamiliesSection,
  PlanningTimelineSection,
} from '../components/StudyGuidesSections';
import {
  ARTICLES,
  DEMO_REVIEW_PREVIEWS,
  FAQS,
  JOURNEY_STEPS,
  SCOPE_COMPARISON,
  SERVICES,
  STUDY_STAGES,
} from '../data/content';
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
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
              Germany Study Pathways Only · {SITE_CONFIG.location.city}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-ink">
              Clear guidance for studying in Germany and the student visa process.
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
                <span>Book a consultation</span>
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
            <figure className="relative overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-elevated">
              <ResilientImage
                src={SITE_CONFIG.assets.heroImageUrl}
                alt={SITE_CONFIG.assets.heroImageAlt}
                fallbackVariant="advisory"
                fallbackCaption="Clear, calm advising for students and families"
                className="h-[300px] w-full object-cover object-top sm:h-[400px] lg:h-[440px]"
              />
              <figcaption className="border-t border-outline-subtle bg-surface px-5 py-4 sm:px-6">
                <p className="text-sm font-medium text-ink">
                  Practical steps—never promises of admission or visa approval.
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Enquiries welcome 24 hours a day, seven days a week; response times may vary.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Verified Trust Strip */}
      <section className="border-y border-outline-subtle bg-surface-low/70 py-10">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 sm:px-8 md:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <Compass className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-display text-sm font-semibold text-ink">
                Germany study pathways only
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                German university admissions and student visa guidance—never work or visit visas.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-display text-sm font-semibold text-ink">
                Students and families welcome
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Written so prospective students and family members can follow the same steps clearly.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-display text-sm font-semibold text-ink">
                Open for enquiries 24/7
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Reach out whenever questions come up; replies are not promised as instant.
              </p>
            </div>
          </div>
        </div>

        {/* Quiet page jump bar for exploring key sections quickly */}
        <div className="mx-auto mt-8 max-w-[1200px] border-t border-outline-subtle px-5 pt-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-ink-muted">
            <span className="text-ink">On this page:</span>
            {[
              { id: 'destinations', label: 'German pathways' },
              { id: 'timeline', label: 'Intake calendar' },
              { id: 'documents', label: 'Document guide' },
              { id: 'families', label: 'For families' },
              { id: 'self-check', label: 'Readiness self-check' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  document.getElementById(item.id)?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }
                className="transition-colors hover:text-primary"
              >
                {item.label}
              </button>
            ))}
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
              <span>View full services &amp; checklist</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-7 shadow-card sm:p-8"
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

      {/* 4. Who This Guidance Supports (Study Stages) */}
      <section className="border-t border-outline-subtle bg-surface-low/50 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
              Where are you starting?
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Guidance shaped around your stage
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Students and families arrive with different questions. Here is how to find the right
              starting point before submitting an enquiry.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {STUDY_STAGES.map((stage) => (
              <article
                key={stage.id}
                className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-7"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-secondary">
                    Stage {stage.index}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">{stage.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{stage.summary}</p>
                  <ul className="mt-5 space-y-2 border-t border-outline-subtle pt-4 text-xs leading-relaxed text-ink-muted">
                    {stage.focusQuestions.map((question, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{question}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('book', stage.enquiryValue)}
                  className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-container"
                >
                  <span>Start an enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Four-Step Journey */}
      <section className="border-t border-outline-subtle py-16 sm:py-24">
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

          {/* Transparent scope comparison */}
          <div className="mt-14 grid gap-6 rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-base font-bold text-ink">
                What YOUTH RESET helps with
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {SCOPE_COMPARISON.included.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-outline-subtle pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <h3 className="font-display text-base font-bold text-ink">
                What stays outside our role
              </h3>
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

          <DecisionDisclaimer compact className="mt-8" />
        </div>
      </section>

      {/* 5b. Destinations & Subject Areas */}
      <DestinationsOverviewSection onNavigate={onNavigate} />

      {/* 5c. Evergreen Intake Planning Calendar */}
      <PlanningTimelineSection />

      {/* 5d. Commonly Requested Document Categories */}
      <DocumentsOverviewSection />

      {/* 5e. Dedicated Section for Parents & Families */}
      <ForFamiliesSection onNavigate={onNavigate} />

      {/* 5f. Calm Planning Readiness Self-Check */}
      <section
        id="self-check"
        className="scroll-mt-20 border-t border-outline-subtle bg-surface-low/50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <ReadinessSelfCheck onNavigate={onNavigate} />
        </div>
      </section>

      {/* 6. Reviews & Stories Showcase (Clearly labeled demo preview) */}
      <section className="border-t border-outline-subtle py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1.5 text-secondary">
                  <MessageSquareQuote className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                    Demo layout preview · Not verified
                  </span>
                </span>
                <span
                  aria-label="Illustrative 5 out of 5 star layout preview"
                  className="inline-flex items-center gap-0.5 text-accent"
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden="true" />
                  ))}
                  <span className="ml-1 font-mono text-xs font-semibold text-ink-muted">
                    Demo layout
                  </span>
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {SITE_CONFIG.reviews.statusHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {SITE_CONFIG.reviews.statusNote}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('stories')}
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-container md:self-auto"
            >
              <span>View full reviews page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {DEMO_REVIEW_PREVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-6 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-0.5" aria-label="5-star demo preview">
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
        </div>
      </section>

      {/* 7. Featured Guide & Companion Resources */}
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
            <article className="flex flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-card lg:col-span-7">
              {featuredArticle.image && (
                <ResilientImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt || featuredArticle.title}
                  fallbackVariant="planner"
                  fallbackCaption="Organized planning checklist"
                  loading="lazy"
                  className="h-60 w-full border-b border-outline-subtle object-cover sm:h-68"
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
                  className="flex flex-1 flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-6 shadow-card"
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

      {/* 8. FAQ Preview */}
      <section className="border-t border-outline-subtle py-16 sm:py-24">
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

      {/* 9. Final CTA Band */}
      <section className="px-5 py-16 sm:px-8 sm:py-24">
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
                <span>Book a consultation</span>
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
