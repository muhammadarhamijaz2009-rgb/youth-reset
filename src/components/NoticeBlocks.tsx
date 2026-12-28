import { Info, ShieldAlert } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface DecisionDisclaimerProps {
  compact?: boolean;
  className?: string;
}

export function DecisionDisclaimer({ compact = false, className = '' }: DecisionDisclaimerProps) {
  return (
    <aside
      aria-label="Important guidance disclaimer"
      className={`rounded-xl border border-outline-variant bg-surface p-5 sm:p-6 ${className}`}
    >
      <div className="flex items-start gap-3.5">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-sm font-semibold text-ink">
            {SITE_CONFIG.disclaimer.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
            {compact ? SITE_CONFIG.disclaimer.short : SITE_CONFIG.disclaimer.full}
          </p>
        </div>
      </div>
    </aside>
  );
}

interface PlaceholderNoticeProps {
  title: string;
  description: string;
  className?: string;
}

export function PlaceholderNotice({ title, description, className = '' }: PlaceholderNoticeProps) {
  return (
    <div
      role="note"
      className={`rounded-xl border border-dashed border-outline bg-secondary-soft/70 p-4 sm:p-5 ${className}`}
    >
      <div className="flex items-start gap-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold text-secondary">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">{description}</p>
        </div>
      </div>
    </div>
  );
}
