import { useEffect, useState } from 'react';
import { Check, Printer, RotateCcw } from 'lucide-react';
import { PREPARATION_CHECKLISTS } from '../data/content';

const STORAGE_KEY = 'youth_reset_prep_checklist_v1';

interface PreparationChecklistProps {
  defaultTab?: 'admissions' | 'visa';
}

export function PreparationChecklist({ defaultTab = 'admissions' }: PreparationChecklistProps) {
  const [activeTab, setActiveTab] = useState<'admissions' | 'visa'>(defaultTab);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setCheckedIds(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, []);

  const persistChecked = (next: Record<string, boolean>) => {
    setCheckedIds(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  };

  const currentGroup =
    PREPARATION_CHECKLISTS.find((group) => group.id === activeTab) || PREPARATION_CHECKLISTS[0];

  const completedCount = currentGroup.items.filter((item) => Boolean(checkedIds[item.id])).length;
  const totalCount = currentGroup.items.length;

  const toggleItem = (id: string) => {
    const next = { ...checkedIds, [id]: !checkedIds[id] };
    persistChecked(next);
  };

  const resetCurrentTab = () => {
    const next = { ...checkedIds };
    for (const item of currentGroup.items) {
      delete next[item.id];
    }
    persistChecked(next);
  };

  return (
    <section
      aria-label="General preparation checklist"
      className="rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-9"
    >
      <div className="flex flex-col gap-5 border-b border-outline-subtle pb-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
            Self-guided planning worksheet
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
            General preparation checklist
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Use this calm checklist to keep track of basic preparation steps on your own device.
            Nothing is uploaded or sent. Always verify official requirements directly with each
            university or government authority.
          </p>
        </div>

        <div className="no-print flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-low px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print checklist</span>
          </button>
          <button
            type="button"
            onClick={resetCurrentTab}
            disabled={completedCount === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-surface px-3.5 py-2 text-xs font-semibold text-ink-muted transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear ticks</span>
          </button>
        </div>
      </div>

      {/* Tabs + subtle count */}
      <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Choose preparation checklist"
          className="inline-flex rounded-lg border border-outline-variant bg-surface-low p-1"
        >
          {PREPARATION_CHECKLISTS.map((group) => {
            const active = activeTab === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(group.id)}
                className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        <p className="text-sm font-medium text-ink-muted">
          <span className="font-mono font-semibold text-primary">
            {completedCount}/{totalCount}
          </span>{' '}
          items ticked
        </p>
      </div>

      <div className="mt-6">
        <h3 className="font-display text-lg font-bold text-ink">{currentGroup.title}</h3>
        <p className="mt-1 text-sm text-ink-muted">{currentGroup.description}</p>

        <ul className="mt-5 divide-y divide-outline-subtle rounded-xl border border-outline-subtle bg-canvas/50">
          {currentGroup.items.map((item) => {
            const checked = Boolean(checkedIds[item.id]);
            return (
              <li key={item.id}>
                <label className="flex cursor-pointer items-start gap-3.5 px-4 py-4 transition-colors hover:bg-surface-low/60 sm:px-5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(item.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline bg-surface'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-sm font-semibold transition-colors ${
                        checked ? 'text-ink-muted line-through' : 'text-ink'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-ink-muted">
                      {item.hint}
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
