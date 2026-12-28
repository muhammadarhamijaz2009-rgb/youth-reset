import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Loader2,
  Mail,
  MessageCircle,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { buildEmailHref, buildWhatsAppHref, SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AskAssistantWidgetProps {
  onNavigate: (route: PageRoute) => void;
}

const STARTER_QUESTIONS = [
  'How do I start applying to universities in Germany?',
  'What are DAAD, uni-assist, and Studienkolleg?',
  'Do you handle only Germany study visas?',
  'What should I check first on pakistan.diplo.de?',
];

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  const blocks: Array<{ type: 'p'; text: string } | { type: 'ul'; items: string[] }> = [];
  let currentList: string[] | null = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      if (currentList) {
        blocks.push({ type: 'ul', items: currentList });
        currentList = null;
      }
      continue;
    }

    const bulletMatch = trimmed.match(/^(?:[-*•]|\d+\.)\s+(.+)$/);
    if (bulletMatch) {
      if (!currentList) currentList = [];
      currentList.push(bulletMatch[1]);
    } else {
      if (currentList) {
        blocks.push({ type: 'ul', items: currentList });
        currentList = null;
      }
      blocks.push({ type: 'p', text: trimmed });
    }
  }

  if (currentList) {
    blocks.push({ type: 'ul', items: currentList });
  }

  const renderInlineBold = (content: string) => {
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={idx} className="font-semibold text-ink">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <div className="space-y-2.5 text-sm leading-relaxed text-ink">
      {blocks.map((block, index) =>
        block.type === 'ul' ? (
          <ul key={index} className="list-disc space-y-1.5 pl-5 text-ink-muted">
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx}>{renderInlineBold(item)}</li>
            ))}
          </ul>
        ) : (
          <p key={index} className="text-ink">
            {renderInlineBold(block.text)}
          </p>
        ),
      )}
    </div>
  );
}

export function AskAssistantWidget({ onNavigate }: AskAssistantWidgetProps) {
  const [open, setOpen] = useState(false);
  const [whatsappNoticeOpen, setWhatsappNoticeOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [lastQuestion, setLastQuestion] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, loading, open]);

  const askQuestion = async (rawQuestion: string, appendUserMessage = true) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    setErrorText(null);
    setLastQuestion(question);

    const historySnapshot = messages.slice(-8).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    if (appendUserMessage) {
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: 'user', text: question },
      ]);
      setInputValue('');
    }

    setLoading(true);
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          history: historySnapshot,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { answer?: string; error?: string }
        | null;

      if (!response.ok || !data?.answer) {
        setErrorText(
          data?.error || 'Could not get an answer right now. Please try again in a moment.',
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: data.answer! },
      ]);
    } catch {
      setErrorText('Unable to reach the assistant server. Please check your connection and retry.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void askQuestion(inputValue, true);
  };

  const handleClear = () => {
    setMessages([]);
    setErrorText(null);
    setLastQuestion(null);
    setInputValue('');
    inputRef.current?.focus();
  };

  return (
    <div className="no-print">
      {/* Stacked floating side buttons: Email, WhatsApp, Ask AI */}
      {!open && (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
          {/* Inline notice when WhatsApp number is not yet configured */}
          {whatsappNoticeOpen && !SITE_CONFIG.contact.whatsappHref && (
            <div
              role="status"
              className="mb-1 w-64 rounded-xl border border-outline-variant bg-surface p-3.5 text-xs shadow-elevated"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-display font-semibold text-ink">WhatsApp link ready to set</p>
                <button
                  type="button"
                  onClick={() => setWhatsappNoticeOpen(false)}
                  aria-label="Dismiss WhatsApp notice"
                  className="text-ink-muted hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1 leading-relaxed text-ink-muted">
                No verified WhatsApp number has been published yet. Use the Email button, Ask AI, or
                send a message through our Contact page while WhatsApp is being set up.
              </p>
              <button
                type="button"
                onClick={() => {
                  setWhatsappNoticeOpen(false);
                  onNavigate('contact');
                }}
                className="mt-2.5 inline-flex items-center gap-1 font-semibold text-primary hover:text-primary-container"
              >
                <span>Open Contact page</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* 1. Email button */}
          <a
            href={
              SITE_CONFIG.contact.emailHref ||
              buildEmailHref('Germany Study Question - YOUTH RESET')
            }
            aria-label={
              SITE_CONFIG.contact.isPlaceholderEmail
                ? `Send a question by email (demo placeholder: ${SITE_CONFIG.contact.email})`
                : `Send a question by email to ${SITE_CONFIG.contact.email}`
            }
            title={
              SITE_CONFIG.contact.isPlaceholderEmail
                ? `Demo placeholder email: ${SITE_CONFIG.contact.email}`
                : `Email: ${SITE_CONFIG.contact.email}`
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-surface text-primary shadow-card transition-transform duration-150 hover:-translate-y-0.5 hover:border-primary hover:bg-primary-soft sm:h-11 sm:w-auto sm:gap-2 sm:px-4"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden text-xs font-semibold sm:inline">Email</span>
          </a>

          {/* 2. WhatsApp button */}
          {SITE_CONFIG.contact.whatsappHref ? (
            <a
              href={buildWhatsAppHref('Assalam-o-Alaikum, I have a question about studying in Germany.') || SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title={`WhatsApp: ${SITE_CONFIG.contact.whatsapp}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-success text-on-primary shadow-card transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95 sm:h-11 sm:w-auto sm:gap-2 sm:px-4"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden text-xs font-semibold sm:inline">WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setWhatsappNoticeOpen((prev) => !prev)}
              aria-label="WhatsApp contact (placeholder until number is added)"
              aria-expanded={whatsappNoticeOpen}
              title="WhatsApp (add verified number before launch)"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-success text-on-primary shadow-card transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95 sm:h-11 sm:w-auto sm:gap-2 sm:px-4"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden text-xs font-semibold sm:inline">WhatsApp</span>
            </button>
          )}

          {/* 3. Ask AI button */}
          <button
            type="button"
            onClick={() => {
              setWhatsappNoticeOpen(false);
              setOpen(true);
            }}
            aria-label="Open AI question helper"
            aria-expanded={open}
            aria-controls="yr-ai-drawer"
            className="inline-flex items-center gap-2.5 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-on-primary shadow-elevated transition-transform duration-150 hover:-translate-y-0.5 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5"
          >
            <Sparkles className="h-4 w-4 text-secondary-container" aria-hidden="true" />
            <span className="hidden sm:inline">Ask AI</span>
            <span className="sm:hidden">AI</span>
          </button>
        </div>
      )}

      {/* Side slide-over Q&A drawer */}
      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-ink/25 backdrop-blur-[1px] sm:bg-ink/15"
          />
          <aside
            id="yr-ai-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="yr-ai-drawer-title"
            className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-[420px] flex-col border-l border-outline-variant bg-canvas shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-outline-subtle bg-surface px-5 py-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary">
                  <Sparkles className="h-4 w-4 text-secondary-container" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="yr-ai-drawer-title"
                    className="font-display text-base font-bold text-ink"
                  >
                    Ask YOUTH RESET
                  </h2>
                  <p className="text-xs text-ink-muted">
                    Germany study &amp; visa Q&amp;A (English, Roman Urdu, Urdu)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear conversation"
                    title="Clear conversation"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-low hover:text-ink"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close AI question helper"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-low hover:text-ink"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Safety note */}
            <div className="border-b border-outline-subtle bg-surface-low/80 px-5 py-2.5 text-[11px] leading-relaxed text-ink-muted">
              AI-generated general guidance only — verify rules on official websites. Do not share
              passport, ID, or bank details.
            </div>

            {/* Conversation area */}
            <div aria-live="polite" className="flex-1 overflow-y-auto px-5 py-5">
              {messages.length === 0 ? (
                <div className="space-y-5">
                  <div className="rounded-xl border border-outline-subtle bg-surface p-4">
                    <div className="flex items-center gap-2 text-primary">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <p className="font-display text-sm font-semibold text-ink">
                        How can I help?
                      </p>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      Ask a general question about German university admissions, Studienkolleg,
                      uni-assist, or Germany student visa checklists (study only). You can ask in
                      English, Roman Urdu, or Urdu.
                    </p>
                  </div>

                  <div>
                    <p className="mb-2.5 text-xs font-semibold text-ink-muted">
                      Suggested questions
                    </p>
                    <div className="flex flex-col gap-2">
                      {STARTER_QUESTIONS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void askQuestion(q, true)}
                          className="rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-left text-xs font-medium text-ink transition-colors hover:border-primary hover:bg-primary-soft/50 hover:text-primary"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-4 py-3 ${
                          msg.role === 'user'
                            ? 'rounded-br-sm bg-primary text-sm leading-relaxed text-on-primary'
                            : 'rounded-bl-sm border border-outline-subtle bg-surface shadow-card'
                        }`}
                      >
                        {msg.role === 'user' ? msg.text : renderFormattedText(msg.text)}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {loading && (
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-ink-muted">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" aria-hidden="true" />
                  <span>Thinking...</span>
                </div>
              )}

              {errorText && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-error/35 bg-error-soft p-3.5 text-xs text-error"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-medium">{errorText}</p>
                      {lastQuestion && (
                        <button
                          type="button"
                          onClick={() => void askQuestion(lastQuestion, false)}
                          className="mt-2 font-semibold underline underline-offset-2"
                        >
                          Retry question
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Input composer + link to consultation */}
            <div className="border-t border-outline-subtle bg-surface px-5 py-4">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <label htmlFor="yr-ai-input" className="sr-only">
                  Ask a question
                </label>
                <input
                  ref={inputRef}
                  id="yr-ai-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your question..."
                  maxLength={1000}
                  disabled={loading}
                  className="min-w-0 flex-1 rounded-lg border border-outline-variant bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-primary disabled:opacity-65"
                />
                <button
                  type="submit"
                  disabled={loading || !inputValue.trim()}
                  aria-label="Send question"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <div className="mt-3 flex items-center justify-between text-xs text-ink-muted">
                <span>Want personal follow-up?</span>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onNavigate('book');
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-primary hover:text-primary-container"
                >
                  <span>Request a consultation</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}
