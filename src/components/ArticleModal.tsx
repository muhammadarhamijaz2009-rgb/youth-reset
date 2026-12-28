import { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { ArticleItem, PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

interface ArticleModalProps {
  article: ArticleItem | null;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function ArticleModal({ article, onClose, onNavigate }: ArticleModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!article) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-subtle px-6 py-4 sm:px-8">
          <div className="min-w-0">
            <p className="text-xs font-medium text-secondary">
              {article.category} · {article.readingTime}
            </p>
            <h2
              id="article-modal-title"
              className="mt-1 font-display text-xl font-bold leading-snug text-ink sm:text-2xl"
            >
              {article.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close article reader"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-outline-variant text-ink-muted transition-colors hover:bg-surface-low hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          {article.image && (
            <div className="mb-6 overflow-hidden rounded-xl border border-outline-subtle">
              <ResilientImage
                src={article.image}
                alt={article.imageAlt || article.title}
                fallbackVariant="planner"
                className="h-56 w-full object-cover sm:h-64"
              />
            </div>
          )}

          <p className="text-base font-medium leading-relaxed text-ink">{article.summary}</p>

          <div className="mt-6 space-y-4 text-[0.975rem] leading-relaxed text-ink-muted">
            {article.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-outline-subtle bg-surface-low p-5">
            <h3 className="font-display text-sm font-semibold text-ink">Key takeaways</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
              {article.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-ink-muted">
            General planning information only. Always confirm current entry requirements and visa
            rules directly with official universities and relevant government authorities.
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-outline-subtle bg-surface-low/60 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            Back to resources
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('book');
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
          >
            <span>Request a consultation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
