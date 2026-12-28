import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { READINESS_QUESTIONS } from '../data/content';
import type { PageRoute } from '../types';

interface ReadinessSelfCheckProps {
  onNavigate: (route: PageRoute, enquiryPreset?: string) => void;
}

export function ReadinessSelfCheck({ onNavigate }: ReadinessSelfCheckProps) {
  const [answers, setAnswers] = useState<Record<string, 'yes' | 'not-yet'>>({});

  const answeredCount = Object.keys(answers).length;
  const totalCount = READINESS_QUESTIONS.length;
  const yesCount = Object.values(answers).filter((v) => v === 'yes').length;
  const visaReady = answers['rq-visa'] === 'yes';

  const getRecommendation = () => {
    if (answeredCount < totalCount) return null;

    if (yesCount <= 2) {
      return {
        heading: 'A calm starting point is best',
        body: 'You are early in exploring study options in Germany—which is completely normal. Begin on DAAD (daad.de) with your family, or request admission guidance to organize your first checklist.',
        cta: 'Request admission guidance',
        preset: 'Germany university admission guidance',
      };
    }

    if (!visaReady) {
      return {
        heading: 'Your German admission groundwork is taking shape',
        body: 'You already have helpful progress on program planning. A smart next step is checking the latest Germany student visa checklist on pakistan.diplo.de alongside your intake timeline.',
        cta: 'Ask about both areas',
        preset: 'Both German admissions & student visa',
      };
    }

    return {
      heading: 'You are well organized to move carefully forward',
      body: 'You have started both German study planning and official visa checklist research. Always verify current requirements directly before submission, or request a short review conversation.',
      cta: 'Request a consultation',
      preset: 'Both German admissions & student visa',
    };
  };

  const recommendation = getRecommendation();

  return (
    <section
      aria-label="Planning readiness self-check"
      className="rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-9"
    >
      <div className="flex flex-col gap-3 border-b border-outline-subtle pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
            Quick self-check
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
            Where are you in your planning?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Answer five quick questions privately in your browser to see a suggested starting step.
            No answers are stored or sent anywhere.
          </p>
        </div>

        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex shrink-0 items-center gap-1.5 self-start text-xs font-semibold text-ink-muted transition-colors hover:text-primary sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <ol className="mt-6 divide-y divide-outline-subtle">
        {READINESS_QUESTIONS.map((q, index) => {
          const choice = answers[q.id];
          return (
            <li
              key={q.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">
                  <span className="mr-2 font-mono text-xs text-secondary">0{index + 1}</span>
                  {q.prompt}
                </p>
                <p className="mt-0.5 pl-6 text-xs text-ink-muted">{q.helpText}</p>
              </div>
              <div className="flex shrink-0 gap-2 pl-6 sm:pl-0">
                <button
                  type="button"
                  aria-pressed={choice === 'yes'}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: 'yes' }))}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    choice === 'yes'
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-outline-variant bg-surface text-ink-muted hover:border-primary hover:text-primary'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  aria-pressed={choice === 'not-yet'}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: 'not-yet' }))}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    choice === 'not-yet'
                      ? 'border-secondary bg-secondary-soft text-secondary'
                      : 'border-outline-variant bg-surface text-ink-muted hover:border-secondary hover:text-secondary'
                  }`}
                >
                  Not yet
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      {recommendation ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-xl border border-primary/25 bg-primary-soft/60 p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-base font-bold text-ink">
                  {recommendation.heading}
                </h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-muted">
                  {recommendation.body}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('book', recommendation.preset)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
            >
              <span>{recommendation.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <p className="mt-5 text-xs text-ink-muted">
          Answered {answeredCount} of {totalCount} questions.
        </p>
      )}
    </section>
  );
}
