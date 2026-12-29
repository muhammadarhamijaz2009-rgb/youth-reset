import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { ArticleModal } from '../components/ArticleModal';
import { FaqAccordion } from '../components/FaqAccordion';
import { GermanyStudyToolsSection } from '../components/GermanyStudyToolsSection';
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
  ConsultationDeskSection,
  TransparencyPledgeSection,
} from '../components/TransparencyPledgeSection';
import {
  ARTICLES,
  DEMO_REVIEW_PREVIEWS,
  FAQS,
  JOURNEY_STEPS,
  SCOPE_COMPARISON,
  SERVICES,
  STUDY_STAGES,
} from '../data/content';
import { buildEmailHref, buildWhatsAppHref, SITE_CONFIG } from '../data/siteConfig';
import type { ArticleItem, PageRoute } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute, enquiryPreset?: string) => void;
}

const SCOPE_HIGHLIGHTS = [
  {
    value: 'Study Only',
    label: 'Germany admissions & student visas',
    detail: 'No work, tourist, or residency pathways.',
  },
  {
    value: '4 Stages',
    label: 'Step-by-step transparent process',
    detail: 'From initial planning to official checklists.',
  },
  {
    value: `${ARTICLES.length} Guides`,
    label: 'Free official-source resources',
    detail: 'Built around DAAD, uni-assist, and diplo.de.',
  },
  {
    value: '24/7',
    label: 'Online enquiries welcome',
    detail: 'Replies are calm and thorough, not instant.',
  },
] as const;

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const featuredArticle = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  const secondaryArticles = ARTICLES.filter((a) => a.id !== featuredArticle.id).slice(0, 2);
  const previewFaqs = FAQS.slice(0, 4);

  const heroWhatsAppHref = buildWhatsAppHref(
    'Assalam-o-Alaikum, I have a question about studying in Germany.',
  );

  return (
    <div>
      {/* 1. Executive Navy Hero featuring official YOUTH RESET banner + founder portrait */}
      <section className="yr-hero-navy relative overflow-hidden text-on-primary">
        <div className="mx-auto grid max-w-[1200px] items-stretch gap-10 px-5 py-14 sm:px-8 sm:py-18 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-secondary-container">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.slogan} · {SITE_CONFIG.location.city}</span>
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.1vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-white">
              Your Germany study roadmap, explained clearly.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Led by <strong className="font-semibold text-white">{SITE_CONFIG.founder.name}</strong>,{' '}
              {SITE_CONFIG.shortDescription} No shortcuts, no false promises—just official German
              study pathways.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-secondary-container px-6 py-3.5 text-sm font-bold text-primary transition-colors hover:bg-[#f0b954]"
              >
                <span>Book a consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {heroWhatsAppHref ? (
                <a
                  href={heroWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <MessageCircle className="h-4 w-4 text-secondary-container" aria-hidden="true" />
                  <span>WhatsApp us</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/12"
                >
                  Explore services
                </button>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/15 pt-6 text-xs font-medium text-white/80 sm:text-sm">
              <a
                href={buildEmailHref('Germany Study Question - YOUTH RESET')}
                className="inline-flex items-center gap-2 transition-colors hover:text-secondary-container"
              >
                <Mail className="h-4 w-4 text-secondary-container" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-secondary-container" aria-hidden="true" />
                <span>{SITE_CONFIG.location.city}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-secondary-container" aria-hidden="true" />
                <span>{SITE_CONFIG.availability.shortLabel}</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#05080f] shadow-elevated">
              <ResilientImage
                src={SITE_CONFIG.assets.officialBannerUrl}
                alt={SITE_CONFIG.assets.officialBannerAlt}
                fallbackVariant="advisory"
                fallbackCaption={`${SITE_CONFIG.businessName} — ${SITE_CONFIG.founder.name}`}
                className="aspect-[3/2] w-full object-cover object-center"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-primary/90 px-5 py-3.5 sm:px-6">
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    {SITE_CONFIG.founder.name}
                  </p>
                  <p className="text-xs text-white/75">
                    {SITE_CONFIG.founder.role} · {SITE_CONFIG.businessName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-secondary-container transition-colors hover:text-white"
                >
                  <span>Meet the founder</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Full-Width 4-Column Honest Scope Strip */}
      <section className="border-b border-outline-subtle bg-surface">
        <div className="mx-auto max-w-[1200px] px-5 py-9 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SCOPE_HIGHLIGHTS.map((item) => (
              <div
                key={item.value}
                className="flex flex-col border-t border-outline-subtle pt-4 first:border-t-0 first:pt-0 sm:border-t-0 sm:pt-0"
              >
                <span className="font-display text-2xl font-extrabold tabular-nums tracking-tight text-primary sm:text-[1.7rem]">
                  {item.value}
                </span>
                <span className="mt-1 text-sm font-semibold text-ink">{item.label}</span>
                <span className="mt-0.5 text-xs leading-relaxed text-ink-muted">{item.detail}</span>
              </div>
            ))}
          </div>

          {/* Quiet page jump bar */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-outline-subtle pt-5 text-xs font-semibold text-ink-muted">
            <span className="text-ink">On this page:</span>
            {[
              { id: 'transparency', label: 'Transparency pledge' },
              { id: 'profile-checker', label: 'Profile planner' },
              { id: 'services', label: 'Services' },
              { id: 'destinations', label: 'German pathways' },
              { id: 'timeline', label: 'Intake calendar' },
              { id: 'documents', label: 'Document guide' },
              { id: 'consultation-desk', label: 'Appointments' },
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

      {/* 3. Anti-Fraud & Transparency Pledge + Official Verification Box */}
      <TransparencyPledgeSection />

      {/* 4. Core Services Overview */}
      <section
        id="services"
        className="scroll-mt-20 border-t border-outline-subtle bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-secondary">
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
                    <span className="font-mono text-sm font-semibold tabular-nums text-secondary">
                      {service.indexLabel}.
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
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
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

      {/* 4b. Interactive Germany Profile Planner & Key Application Terms (no language courses) */}
      <GermanyStudyToolsSection onNavigate={onNavigate} />

      {/* 5. Four-Step Transparent Process */}
      <section className="border-t border-outline-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-secondary">
              The transparent path
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Step by step, at a pace that feels manageable
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              A clear structure designed to reduce confusion from your first question to submitting
              directly through official German channels.
            </p>
          </div>

          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex flex-col border-t-2 border-primary/20 pt-5"
              >
                <span className="font-mono text-sm font-semibold tabular-nums text-secondary">
                  {step.number}.
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
                <p className="mt-4 text-xs font-medium text-primary">{step.outcomeNote}</p>
              </li>
            ))}
          </ol>

          {/* Transparent scope comparison */}
          <div className="mt-14 grid gap-6 rounded-2xl border border-outline-variant bg-canvas p-6 sm:p-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-base font-bold text-ink">
                What {SITE_CONFIG.businessName} helps with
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

      {/* 6. Who This Guidance Supports (Study Stages) */}
      <section className="border-t border-outline-subtle bg-surface-low/60 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-secondary">
              Where are you starting?
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Guidance shaped around your stage
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Students and families arrive with different questions. Pick the stage closest to
              yours before submitting a consultation request.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {STUDY_STAGES.map((stage) => (
              <article
                key={stage.id}
                className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-7"
              >
                <div>
                  <p className="text-xs font-semibold text-secondary">Stage {stage.index}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">{stage.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{stage.summary}</p>
                  <ul className="mt-5 space-y-2 border-t border-outline-subtle pt-4 text-xs leading-relaxed text-ink-muted">
                    {stage.focusQuestions.map((question, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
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

      {/* 7. Destinations & Subject Areas */}
      <DestinationsOverviewSection onNavigate={onNavigate} />

      {/* 8. Evergreen Intake Planning Calendar */}
      <PlanningTimelineSection />

      {/* 9. Commonly Requested Document Categories */}
      <DocumentsOverviewSection />

      {/* 10. Dedicated Section for Parents & Families */}
      <ForFamiliesSection onNavigate={onNavigate} />

      {/* 11. Interactive Readiness Self-Check */}
      <section
        id="self-check"
        className="scroll-mt-20 border-t border-outline-subtle bg-surface-low/60 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <ReadinessSelfCheck onNavigate={onNavigate} />
        </div>
      </section>

      {/* 12. Reviews & Stories Showcase (Unboxed metadata, clearly labeled demo preview) */}
      <section className="border-t border-outline-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-ink-muted">
                <span className="font-semibold text-secondary">Demo layout preview</span>
                <span aria-hidden="true">·</span>
                <span>Not verified</span>
                <span aria-hidden="true">·</span>
                <span
                  aria-label="Illustrative 5 out of 5 star layout preview"
                  className="inline-flex items-center gap-0.5 text-accent"
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden="true" />
                  ))}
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
                className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-canvas p-6 shadow-card"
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
                    <span className="text-[11px] font-semibold text-secondary">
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

      {/* 13. Office & Appointment Desk Banner */}
      <ConsultationDeskSection onNavigate={onNavigate} />

      {/* 14. Featured Guide & Companion Resources */}
      <section className="border-t border-outline-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-secondary">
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
            <article className="flex flex-col overflow-hidden rounded-2xl border border-outline-variant bg-canvas shadow-card lg:col-span-7">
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
                  className="flex flex-1 flex-col justify-between rounded-2xl border border-outline-variant bg-canvas p-6 shadow-card"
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

      {/* 15. FAQ Preview */}
      <section className="border-t border-outline-subtle bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-secondary">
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

      {/* 16. Final Navy CTA Band */}
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="yr-gradient-band mx-auto max-w-[1200px] rounded-2xl px-6 py-12 text-on-primary shadow-elevated sm:px-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.08em] text-secondary-container">
                Ready to start?
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                Bring your questions. We will map the official next steps together.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                Send a short consultation request anytime—24 hours a day, seven days a week. No
                sensitive identity documents are requested on this website.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-secondary-container px-6 py-3.5 text-sm font-bold text-primary transition-colors hover:bg-[#f0b954]"
              >
                <span>Book a consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Contact details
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
