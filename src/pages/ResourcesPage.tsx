import { useState } from 'react';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import { ArticleModal } from '../components/ArticleModal';
import { PlaceholderNotice } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { ARTICLE_CATEGORIES, ARTICLES, OFFICIAL_GERMAN_PORTALS } from '../data/content';
import type { ArticleItem, PageRoute } from '../types';

interface ResourcesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ArticleItem['category']>('All');
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  const featuredArticle = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  const filteredArticles =
    selectedCategory === 'All'
      ? ARTICLES.filter((a) => a.id !== featuredArticle.id)
      : ARTICLES.filter((a) => a.category === selectedCategory);

  const showFeaturedBanner =
    selectedCategory === 'All' || featuredArticle.category === selectedCategory;

  return (
    <div>
      <PageHeader
        eyebrow="Blog & Resources · Germany Study Only"
        title="Plain-language Germany study guides for planning ahead."
        description="Evergreen guides written to help students and families organize German university admissions and study-visa research. Always verify current deadlines, fees, and blocked account rules on official German websites."
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          {/* Interactive category filter */}
          <div className="flex flex-col gap-3 border-b border-outline-subtle pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter resources by category"
              className="flex flex-wrap items-center gap-2"
            >
              {ARTICLE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline-variant bg-surface text-ink-muted hover:border-primary hover:text-primary'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="text-xs font-medium text-ink-muted">
              Showing {selectedCategory === 'All' ? ARTICLES.length : filteredArticles.length}{' '}
              {(selectedCategory === 'All' ? ARTICLES.length : filteredArticles.length) === 1
                ? 'guide'
                : 'guides'}
            </p>
          </div>

          {/* Featured article */}
          {showFeaturedBanner && selectedCategory === 'All' && (
            <article className="mt-10 grid overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-card lg:grid-cols-12">
              <div className="lg:col-span-5">
                {featuredArticle.image && (
                  <ResilientImage
                    src={featuredArticle.image}
                    alt={featuredArticle.imageAlt || featuredArticle.title}
                    fallbackVariant="planner"
                    fallbackCaption="Planning guide"
                    className="h-60 w-full object-cover lg:h-full"
                  />
                )}
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <p className="text-xs font-semibold text-secondary">
                  Featured · {featuredArticle.category} · {featuredArticle.readingTime}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
                  {featuredArticle.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                  {featuredArticle.summary}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="mt-6 inline-flex items-center gap-2 self-start rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
                >
                  <span>Read full guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          )}

          {/* Article grid */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-7"
              >
                <div>
                  <p className="text-xs font-medium text-secondary">
                    {article.category} · {article.readingTime}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{article.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-container"
                >
                  <span>Read guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          {/* Official German Portals Directory */}
          <section
            aria-label="Official German portals directory"
            className="mt-14 rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
              External official sources · Unaffiliated with YOUTH RESET
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink">
              Official German portals to check directly
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
              Verify current degree listings, recognition rules, application portals, blocked
              account guidance, and student visa checklists on these official sites.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {OFFICIAL_GERMAN_PORTALS.map((portal) => (
                <a
                  key={portal.id}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-outline-subtle bg-canvas p-4 transition-colors hover:border-primary hover:bg-primary-soft/30"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-ink group-hover:text-primary">
                        {portal.name}
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-secondary">{portal.domain}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">{portal.purpose}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Non-functional newsletter visual concept, clearly labeled */}
          <section
            aria-label="Newsletter concept preview"
            className="mt-10 rounded-2xl border border-dashed border-outline bg-surface-low/80 p-6 sm:p-8"
          >
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-secondary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.12em]">
                    Optional future feature · Visual preview only
                  </p>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-ink">
                  Resource updates by email
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  No live newsletter subscription service is connected on this website yet. This
                  preview layout is ready if YOUTH RESET decides to launch email updates later.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="newsletter-preview" className="sr-only">
                    Email address (preview only, disabled)
                  </label>
                  <input
                    id="newsletter-preview"
                    type="email"
                    disabled
                    placeholder="Not connected in preview"
                    className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm text-ink-muted placeholder:text-ink-muted/70 disabled:cursor-not-allowed disabled:opacity-75"
                  />
                  <button
                    type="button"
                    disabled
                    className="shrink-0 rounded-lg border border-outline-variant bg-surface-mid px-4 py-2.5 text-sm font-semibold text-ink-muted disabled:cursor-not-allowed"
                  >
                    Preview only
                  </button>
                </div>
              </div>
            </div>
          </section>

          <PlaceholderNotice
            className="mt-8"
            title="Note about evergreen planning guides"
            description="These guides intentionally avoid quoting exact euro blocked account amounts, visa fees, or embassy wait times that change frequently. Always verify current rules directly on the official German portals linked above."
          />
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
