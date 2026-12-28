import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FaqAccordion } from '../components/FaqAccordion';
import { DecisionDisclaimer } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { FAQS } from '../data/content';
import type { FaqItem, PageRoute } from '../types';

interface FaqsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Getting Started',
  'Guidance Scope',
  'Preparation',
  'Availability',
];

export function FaqsPage({ onNavigate }: FaqsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');

  const visibleFaqs =
    selectedCategory === 'All'
      ? FAQS
      : FAQS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <PageHeader
        eyebrow="Frequently Asked Questions"
        title="Clear answers before you take the next step."
        description="Honest guidance on what YOUTH RESET does, how enquiries work, what to prepare, and why official authorities make all admission and visa decisions."
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <div
            role="tablist"
            aria-label="Filter FAQs by topic"
            className="flex flex-wrap gap-2 pb-6"
          >
            {FAQ_CATEGORIES.map((category) => {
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

          <FaqAccordion
            key={selectedCategory}
            items={visibleFaqs}
            defaultOpenId={visibleFaqs[0]?.id}
          />

          <DecisionDisclaimer compact className="mt-12" />

          <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-low/80 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                Still have a question that is not listed?
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Send a short message anytime—no finalized plan or documents required.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg border border-outline-variant bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                Contact page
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
