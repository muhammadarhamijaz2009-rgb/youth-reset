import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Compass,
  Loader2,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { DecisionDisclaimer } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

interface BookConsultationPageProps {
  initialEnquiryType?: string;
  onNavigate: (route: PageRoute) => void;
}

const ENQUIRY_OPTIONS = [
  {
    value: 'University admission guidance',
    title: 'University admission guidance',
    description: 'Explore study options, organize published requirements, and plan applications.',
    icon: Compass,
  },
  {
    value: 'Visa process guidance',
    title: 'Visa process guidance',
    description: 'Review official checklist steps and organize your preparation calmly.',
    icon: ClipboardList,
  },
  {
    value: 'Both admissions and visa guidance',
    title: 'Both areas together',
    description: 'Ask how university application planning connects with later visa preparation.',
    icon: Users,
  },
];

const STEPS = [
  { num: 1, label: 'Enquiry type' },
  { num: 2, label: 'Your details' },
  { num: 3, label: 'Short message' },
  { num: 4, label: 'Review' },
];

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function BookConsultationPage({
  initialEnquiryType,
  onNavigate,
}: BookConsultationPageProps) {
  const [step, setStep] = useState<number>(1);
  const [enquiryType, setEnquiryType] = useState<string>(
    initialEnquiryType || 'University admission guidance',
  );
  const [fullName, setFullName] = useState('');
  const [whoIsEnquiring, setWhoIsEnquiring] = useState<'Student' | 'Parent / Family Member'>(
    'Student',
  );
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredContact, setPreferredContact] = useState<'Email' | 'Phone / WhatsApp'>('Email');
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialEnquiryType) {
      setEnquiryType(initialEnquiryType);
    }
  }, [initialEnquiryType]);

  const validateCurrentStep = (): string | null => {
    if (step === 1) {
      if (!enquiryType) return 'Please select what you would like guidance on.';
    }
    if (step === 2) {
      if (fullName.trim().length < 2) return 'Please enter your name (at least 2 characters).';
      if (!isValidEmail(email)) return 'Please enter a valid email address.';
      if (phone.trim()) {
        const digits = phone.replace(/[\s()+-]/g, '');
        if (!/^\d{7,15}$/.test(digits)) {
          return 'If adding a phone number, enter 7–15 digits.';
        }
      }
    }
    if (step === 3) {
      if (message.trim().length < 15) {
        return 'Please share a short note about your questions (at least 15 characters).';
      }
    }
    return null;
  };

  const handleNext = () => {
    const validationError = validateCurrentStep();
    if (validationError) {
      setErrorText(validationError);
      return;
    }
    setErrorText(null);
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setErrorText(null);
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleFinalSubmit = () => {
    setErrorText(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrorText(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Consultation Request"
        title="Request a consultation step by step."
        description="This is a consultation request—not a confirmed appointment. No sensitive identity, passport, or financial documents are requested on this website."
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          {/* Safety reminder */}
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-outline-variant bg-surface-low p-4 text-sm text-ink-muted">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
            <p>
              <span className="font-semibold text-ink">Keep personal documents private: </span>
              Please do not enter passport numbers, ID numbers, bank details, or private academic
              records below. Pricing &amp; next steps: {SITE_CONFIG.pricingNote}.
            </p>
          </div>

          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-success/35 bg-surface p-7 shadow-[var(--shadow-card)] sm:p-10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success-soft text-success">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-ink sm:text-3xl">
                Consultation request preview ready
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                Thank you, <span className="font-semibold text-ink">{fullName}</span>. This request
                is <span className="font-semibold text-ink">not a confirmed booking</span>, and no
                external message has been sent because verified contact channels and a live booking
                backend are not connected in this preview.
              </p>

              <dl className="mt-6 divide-y divide-outline-subtle rounded-xl border border-outline-subtle bg-surface-low/60 px-5 py-2 text-sm">
                <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                  <dt className="text-ink-muted">Enquiry type</dt>
                  <dd className="font-semibold text-ink">{enquiryType}</dd>
                </div>
                <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                  <dt className="text-ink-muted">Enquiring as</dt>
                  <dd className="font-semibold text-ink">{whoIsEnquiring}</dd>
                </div>
                <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                  <dt className="text-ink-muted">Preferred follow-up</dt>
                  <dd className="font-semibold text-ink">{preferredContact}</dd>
                </div>
                <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                  <dt className="text-ink-muted">Email</dt>
                  <dd className="font-semibold text-ink">{email}</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-outline-variant bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  Start a new request
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
                >
                  Return to Home
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-outline-variant bg-surface p-6 shadow-[var(--shadow-card)] sm:p-9">
              {/* Step progress indicator */}
              <nav aria-label="Request progress" className="mb-8 border-b border-outline-subtle pb-6">
                <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {STEPS.map((s) => {
                    const isCurrent = step === s.num;
                    const isDone = step > s.num;
                    return (
                      <li
                        key={s.num}
                        aria-current={isCurrent ? 'step' : undefined}
                        className="flex items-center gap-2.5"
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                            isDone
                              ? 'bg-primary text-on-primary'
                              : isCurrent
                                ? 'border-2 border-primary bg-primary-soft text-primary'
                                : 'border border-outline-variant bg-surface-low text-ink-muted'
                          }`}
                        >
                          {isDone ? '✓' : s.num}
                        </span>
                        <span
                          className={`text-xs font-semibold sm:text-sm ${
                            isCurrent ? 'text-ink' : 'text-ink-muted'
                          }`}
                        >
                          {s.label}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              {errorText && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-2.5 rounded-lg border border-error/40 bg-error-soft px-4 py-3 text-sm font-medium text-error"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorText}</span>
                </div>
              )}

              {/* Step 1: Choose enquiry type */}
              {step === 1 && (
                <div>
                  <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                    What would you like help with?
                  </h2>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    Select the area that best matches your current questions.
                  </p>

                  <div className="mt-6 space-y-3" role="radiogroup" aria-label="Enquiry type">
                    {ENQUIRY_OPTIONS.map((option) => {
                      const Icon = option.icon;
                      const selected = enquiryType === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setEnquiryType(option.value)}
                          className={`flex w-full items-start gap-4 rounded-xl border p-5 text-left transition-colors ${
                            selected
                              ? 'border-primary bg-primary-soft/60'
                              : 'border-outline-variant bg-surface hover:border-primary/60'
                          }`}
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                              selected
                                ? 'bg-primary text-on-primary'
                                : 'bg-surface-low text-primary'
                            }`}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="font-display text-base font-bold text-ink">
                              {option.title}
                            </p>
                            <p className="mt-1 text-sm text-ink-muted">{option.description}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Contact details */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                      Your contact details
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-muted">
                      Share how the team could follow up once live enquiries are connected.
                    </p>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-ink">Who is enquiring?</span>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      {(['Student', 'Parent / Family Member'] as const).map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setWhoIsEnquiring(role)}
                          aria-pressed={whoIsEnquiring === role}
                          className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                            whoIsEnquiring === role
                              ? 'border-primary bg-primary-soft text-primary'
                              : 'border-outline-variant bg-surface text-ink-muted hover:border-primary'
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="book-name" className="block text-sm font-semibold text-ink">
                      Full name <span className="text-error">*</span>
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="book-email" className="block text-sm font-semibold text-ink">
                        Email address <span className="text-error">*</span>
                      </label>
                      <input
                        id="book-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="book-phone" className="block text-sm font-semibold text-ink">
                        Phone / WhatsApp <span className="font-normal text-ink-muted">(optional)</span>
                      </label>
                      <input
                        id="book-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 ..."
                        className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="book-preferred"
                      className="block text-sm font-semibold text-ink"
                    >
                      Preferred follow-up method
                    </label>
                    <select
                      id="book-preferred"
                      value={preferredContact}
                      onChange={(e) =>
                        setPreferredContact(e.target.value as 'Email' | 'Phone / WhatsApp')
                      }
                      className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-ink focus:border-primary"
                    >
                      <option value="Email">Email</option>
                      <option value="Phone / WhatsApp">Phone / WhatsApp</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 3: Short message */}
              {step === 3 && (
                <div>
                  <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                    Tell us briefly what you would like to clarify
                  </h2>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    A few lines about your current stage and top questions are plenty. Please omit
                    passport numbers, ID scans, or bank details.
                  </p>

                  <div className="mt-6">
                    <label htmlFor="book-message" className="block text-sm font-semibold text-ink">
                      Short message <span className="text-error">*</span>
                    </label>
                    <textarea
                      id="book-message"
                      rows={6}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Example: I am exploring undergraduate options and would like help understanding how to organize my application checklist."
                      className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary"
                    />
                    <p className="mt-2 text-xs text-ink-muted">
                      {SITE_CONFIG.availability.label} — response times may vary.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 4: Review */}
              {step === 4 && (
                <div>
                  <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                    Review your consultation request
                  </h2>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    Double-check your details before submitting. This submits a consultation request
                    preview, not a confirmed appointment.
                  </p>

                  <dl className="mt-6 divide-y divide-outline-subtle rounded-xl border border-outline-subtle bg-surface-low/60 px-5 py-2 text-sm">
                    <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                      <dt className="text-ink-muted">Enquiry type</dt>
                      <dd className="font-semibold text-ink">{enquiryType}</dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                      <dt className="text-ink-muted">Enquiring as</dt>
                      <dd className="font-semibold text-ink">{whoIsEnquiring}</dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                      <dt className="text-ink-muted">Name</dt>
                      <dd className="font-semibold text-ink">{fullName}</dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                      <dt className="text-ink-muted">Email</dt>
                      <dd className="font-semibold text-ink">{email}</dd>
                    </div>
                    {phone.trim() && (
                      <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                        <dt className="text-ink-muted">Phone / WhatsApp</dt>
                        <dd className="font-semibold text-ink">{phone}</dd>
                      </div>
                    )}
                    <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                      <dt className="text-ink-muted">Preferred contact</dt>
                      <dd className="font-semibold text-ink">{preferredContact}</dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-ink-muted">Message</dt>
                      <dd className="mt-1.5 whitespace-pre-wrap text-ink">{message}</dd>
                    </div>
                  </dl>
                </div>
              )}

              {/* Step controls */}
              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-outline-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary disabled:opacity-60"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-xs text-ink-muted">Step 1 of 4</span>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting request...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit consultation request</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}

          <DecisionDisclaimer compact className="mt-10" />
        </div>
      </section>
    </div>
  );
}
