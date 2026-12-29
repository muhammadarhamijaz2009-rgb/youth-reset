import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Compass,
  Copy,
  Edit3,
  Globe,
  Mail,
  MessageCircle,
  Printer,
  ShieldAlert,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { DecisionDisclaimer } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { PRIVACY_SECTIONS, TERMS_SECTIONS } from '../data/content';
import { buildEmailHref, buildWhatsAppHref, SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

const BOOKING_DRAFT_KEY = 'youth_reset_booking_draft_v1';

interface BookConsultationPageProps {
  initialEnquiryType?: string;
  onNavigate: (route: PageRoute) => void;
}

const ENQUIRY_OPTIONS = [
  {
    value: 'Germany university admission guidance',
    title: 'Germany university admission guidance',
    description:
      'Explore bachelor’s, master’s, or Studienkolleg pathways on DAAD, uni-assist, and university portals.',
    icon: Compass,
  },
  {
    value: 'Germany student visa process guidance',
    title: 'Germany student visa process guidance',
    description:
      'Organize official study-visa checklist steps (study only—no work, tourist, or PR visas).',
    icon: ClipboardList,
  },
  {
    value: 'Both German admissions & student visa',
    title: 'Both German admissions & study visa',
    description:
      'Plan university applications together with later Germany national student visa preparation.',
    icon: Users,
  },
];

const DEGREE_LEVELS = [
  'Bachelor’s degree',
  'Master’s degree',
  'Studienkolleg / Foundation',
  'Still deciding',
];

const STUDY_LANGUAGES = ['English-taught', 'German-taught', 'Open to both', 'Not sure yet'];

const TARGET_INTAKES = [
  'Winter semester',
  'Summer semester',
  'Next available intake',
  'Just exploring',
];

const SESSION_FORMATS = [
  { value: 'Online video call', note: 'Screen-share friendly for students & parents' },
  { value: 'Phone call', note: 'Simple voice call once number is confirmed' },
  { value: 'WhatsApp chat / call', note: 'Subject to verified WhatsApp setup' },
  { value: 'In-person (Lahore, Pakistan)', note: 'Location details confirmed before meeting' },
];

const TIME_WINDOWS = [
  'Morning (9:00 AM – 12:00 PM PKT)',
  'Afternoon (12:00 PM – 4:00 PM PKT)',
  'Evening (4:00 PM – 8:00 PM PKT)',
  'Late evening (8:00 PM – 11:00 PM PKT)',
  'Flexible / any time',
];

const EDUCATION_STAGES = [
  'Not specified',
  'Intermediate / FSc / FA / ICom',
  'O/A-Levels or IB',
  'Bachelor’s (final year)',
  'Bachelor’s (completed)',
  'Other academic background',
];

const STEPS = [
  { num: 1, label: 'Study goal' },
  { num: 2, label: 'Session details' },
  { num: 3, label: 'Your info' },
  { num: 4, label: 'Review & consent' },
];

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatReadableDate(iso: string): string {
  if (!iso) return 'Flexible (no date selected)';
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return iso;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  if (Number.isNaN(dateObj.getTime())) return iso;
  return dateObj.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function generateRequestRef(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `YR-${suffix}`;
}

export function BookConsultationPage({
  initialEnquiryType,
  onNavigate,
}: BookConsultationPageProps) {
  const [step, setStep] = useState<number>(1);

  // Step 1: Germany study goal
  const [enquiryType, setEnquiryType] = useState<string>(
    initialEnquiryType || 'Germany university admission guidance',
  );
  const [degreeLevel, setDegreeLevel] = useState<string>('Bachelor’s degree');
  const [studyLanguage, setStudyLanguage] = useState<string>('English-taught');
  const [targetIntake, setTargetIntake] = useState<string>('Winter semester');

  // Step 2: Session preferences
  const [sessionFormat, setSessionFormat] = useState<string>('Online video call');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [timeWindow, setTimeWindow] = useState<string>('Flexible / any time');

  // Step 3: Contact & background
  const [whoIsEnquiring, setWhoIsEnquiring] = useState<'Student' | 'Parent / Family Member'>(
    'Student',
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [educationStage, setEducationStage] = useState('Not specified');
  const [message, setMessage] = useState('');

  // Step 4: Consent & status
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [draftHydrated, setDraftHydrated] = useState(false);
  const [lastSavedLabel, setLastSavedLabel] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [requestRef, setRequestRef] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const tomorrowIso = getTomorrowIso();

  // Restore saved local draft on mount so a student's updates persist privately on their device
  useEffect(() => {
    try {
      const savedRaw = window.localStorage.getItem(BOOKING_DRAFT_KEY);
      if (savedRaw) {
        const draft = JSON.parse(savedRaw) as Record<string, unknown>;
        if (draft && typeof draft === 'object') {
          if (!initialEnquiryType && typeof draft.enquiryType === 'string' && draft.enquiryType) {
            setEnquiryType(draft.enquiryType);
          }
          if (typeof draft.degreeLevel === 'string') setDegreeLevel(draft.degreeLevel);
          if (typeof draft.studyLanguage === 'string') setStudyLanguage(draft.studyLanguage);
          if (typeof draft.targetIntake === 'string') setTargetIntake(draft.targetIntake);
          if (typeof draft.sessionFormat === 'string') setSessionFormat(draft.sessionFormat);
          if (typeof draft.preferredDate === 'string') setPreferredDate(draft.preferredDate);
          if (typeof draft.timeWindow === 'string') setTimeWindow(draft.timeWindow);
          if (draft.whoIsEnquiring === 'Student' || draft.whoIsEnquiring === 'Parent / Family Member') {
            setWhoIsEnquiring(draft.whoIsEnquiring);
          }
          if (typeof draft.fullName === 'string') setFullName(draft.fullName);
          if (typeof draft.email === 'string') setEmail(draft.email);
          if (typeof draft.phone === 'string') setPhone(draft.phone);
          if (typeof draft.city === 'string') setCity(draft.city);
          if (typeof draft.educationStage === 'string') setEducationStage(draft.educationStage);
          if (typeof draft.message === 'string') setMessage(draft.message);
          setLastSavedLabel('Saved on this device');
        }
      }
    } catch {
      // Ignore storage access errors in private/restricted browsers
    } finally {
      setDraftHydrated(true);
    }
  }, [initialEnquiryType]);

  // Auto-save updates locally whenever any field changes
  useEffect(() => {
    if (!draftHydrated || submitted) return;
    try {
      window.localStorage.setItem(
        BOOKING_DRAFT_KEY,
        JSON.stringify({
          enquiryType,
          degreeLevel,
          studyLanguage,
          targetIntake,
          sessionFormat,
          preferredDate,
          timeWindow,
          whoIsEnquiring,
          fullName,
          email,
          phone,
          city,
          educationStage,
          message,
        }),
      );
      if (fullName || email || message || preferredDate || city || phone) {
        setLastSavedLabel('Draft auto-saved locally');
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [
    draftHydrated,
    submitted,
    enquiryType,
    degreeLevel,
    studyLanguage,
    targetIntake,
    sessionFormat,
    preferredDate,
    timeWindow,
    whoIsEnquiring,
    fullName,
    email,
    phone,
    city,
    educationStage,
    message,
  ]);

  useEffect(() => {
    if (initialEnquiryType) {
      setEnquiryType(initialEnquiryType);
      setSubmitted(false);
      setStep(1);
      setErrorText(null);
    }
  }, [initialEnquiryType]);

  useEffect(() => {
    if (!legalModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [legalModal]);

  const buildRequestBodyLines = (refCode: string) =>
    [
      `Request Reference: ${refCode} (Not a confirmed appointment)`,
      `Guidance Focus: ${enquiryType}`,
      `Degree Pathway: ${degreeLevel}`,
      `Language Preference: ${studyLanguage}`,
      `Target Intake: ${targetIntake}`,
      '',
      `Preferred Format: ${sessionFormat}`,
      `Preferred Date: ${formatReadableDate(preferredDate)}`,
      `Preferred Time Window: ${timeWindow}`,
      '',
      `Enquiring As: ${whoIsEnquiring}`,
      `Full Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone / WhatsApp: ${phone.trim()}` : null,
      city.trim() ? `City: ${city.trim()}` : null,
      educationStage !== 'Not specified' ? `Academic Stage: ${educationStage}` : null,
      '',
      'Questions / Notes:',
      message.trim(),
      '',
      'Consent: Confirmed study-only scope and agreed not to share sensitive ID/passport/bank records.',
    ].filter((line): line is string => line !== null);

  const buildRequestText = (refCode: string) =>
    [
      `To: ${SITE_CONFIG.contact.email}`,
      `Subject: YOUTH RESET Consultation Request (${refCode}) — ${enquiryType}`,
      '',
      ...buildRequestBodyLines(refCode),
    ].join('\n');

  const buildRequestMailto = (refCode: string) => {
    const subject = `YOUTH RESET Consultation Request (${refCode}): ${enquiryType}`;
    const body = buildRequestBodyLines(refCode).join('\n');
    return buildEmailHref(subject, body);
  };

  const handleCopyRequest = async () => {
    try {
      await navigator.clipboard.writeText(buildRequestText(requestRef));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted browsers
    }
  };

  const scrollToCard = () => {
    document.getElementById('consultation-form-card')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const validateCurrentStep = (): string | null => {
    if (step === 1) {
      if (!enquiryType) return 'Please choose what you would like guidance on.';
    }
    if (step === 2) {
      if (preferredDate && preferredDate < tomorrowIso) {
        return 'Please choose tomorrow or a future date, or leave the date blank for flexible timing.';
      }
    }
    if (step === 3) {
      if (fullName.trim().length < 2) {
        return 'Please enter your full name (at least 2 characters).';
      }
      if (!isValidEmail(email)) {
        return 'Please enter a valid email address so we can respond.';
      }
      if (phone.trim()) {
        const digits = phone.replace(/[\s()+-]/g, '');
        if (!/^\d{7,15}$/.test(digits)) {
          return 'If adding a phone or WhatsApp number, please enter 7–15 digits.';
        }
      }
      if (message.trim().length < 15) {
        return 'Please share a brief note about your Germany study questions (at least 15 characters).';
      }
    }
    if (step === 4) {
      if (!privacyConsent) {
        return 'Please tick the privacy & scope acknowledgement box before preparing your request.';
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
    scrollToCard();
  };

  const handleBack = () => {
    setErrorText(null);
    setStep((prev) => Math.max(prev - 1, 1));
    scrollToCard();
  };

  const jumpToStep = (target: number) => {
    setErrorText(null);
    setStep(target);
    scrollToCard();
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < 4) {
      handleNext();
      return;
    }
    const validationError = validateCurrentStep();
    if (validationError) {
      setErrorText(validationError);
      return;
    }
    setErrorText(null);
    setRequestRef(generateRequestRef());
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    setFullName('');
    setEmail('');
    setPhone('');
    setCity('');
    setPreferredDate('');
    setEducationStage('Not specified');
    setMessage('');
    setPrivacyConsent(false);
    setErrorText(null);
    setRequestRef('');
    setLastSavedLabel(null);
    try {
      window.localStorage.removeItem(BOOKING_DRAFT_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const activeLegalSections = legalModal === 'privacy' ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <div>
      <PageHeader
        eyebrow="Consultation Setup · Germany Study Only"
        title="Book a Germany study consultation request."
        description="Choose your study pathway, preferred session format, and questions in four quick steps. No sensitive documents are requested, and enquiries are welcome 24/7."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1160px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
          {/* Main Booking Setup Card */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-success/35 bg-surface p-7 shadow-card sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success-soft text-success">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="rounded-md bg-surface-low px-3 py-1.5 font-mono text-xs font-semibold text-primary">
                    Ref: {requestRef}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-2xl font-bold text-ink sm:text-3xl">
                  Your consultation request is ready
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                  Thank you, <span className="font-semibold text-ink">{fullName}</span>. Please note
                  this is a <span className="font-semibold text-ink">consultation request—not a confirmed appointment</span>.
                  Send it via your email app below to{' '}
                  <span className="font-semibold text-ink">{SITE_CONFIG.contact.email}</span>
                  {SITE_CONFIG.contact.isPlaceholderEmail
                    ? ' (demo placeholder until the verified email is added).'
                    : '.'}
                </p>

                <dl className="mt-6 grid gap-x-8 gap-y-3 rounded-xl border border-outline-subtle bg-surface-low/60 p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-ink-muted">Guidance focus</dt>
                    <dd className="font-semibold text-ink">{enquiryType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-ink-muted">Pathway &amp; language</dt>
                    <dd className="font-semibold text-ink">
                      {degreeLevel} · {studyLanguage}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-ink-muted">Target intake</dt>
                    <dd className="font-semibold text-ink">{targetIntake}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-ink-muted">Preferred format</dt>
                    <dd className="font-semibold text-ink">{sessionFormat}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-ink-muted">Preferred date &amp; time</dt>
                    <dd className="font-semibold text-ink">
                      {formatReadableDate(preferredDate)}
                      <span className="block text-xs font-normal text-ink-muted">{timeWindow}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-ink-muted">Contact</dt>
                    <dd className="font-semibold text-ink">
                      {email}
                      {phone.trim() ? (
                        <span className="block text-xs font-normal text-ink-muted">{phone}</span>
                      ) : null}
                    </dd>
                  </div>
                </dl>

                <div className="no-print mt-8 flex flex-wrap gap-3">
                  <a
                    href={buildRequestMailto(requestRef)}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send via email app</span>
                  </a>
                  {buildWhatsAppHref(buildRequestText(requestRef)) && (
                    <a
                      href={buildWhatsAppHref(buildRequestText(requestRef))!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-success px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:opacity-95"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleCopyRequest()}
                    className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-success" aria-hidden="true" />
                        <span>Copied request</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy text</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>Print summary</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:border-primary hover:text-primary"
                  >
                    New request
                  </button>
                </div>
              </div>
            ) : (
              <form
                id="consultation-form-card"
                onSubmit={handleFormSubmit}
                noValidate
                className="scroll-mt-24 rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-9"
              >
                {/* Local auto-save status bar */}
                {lastSavedLabel && (
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface-low/80 px-3.5 py-2 text-xs text-ink-muted">
                    <span>{lastSavedLabel} — edit anytime, updates automatically.</span>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="font-semibold text-primary hover:underline"
                    >
                      Clear draft
                    </button>
                  </div>
                )}

                {/* Step progress indicator */}
                <nav
                  aria-label="Consultation request progress"
                  className="mb-8 border-b border-outline-subtle pb-6"
                >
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

                {/* STEP 1: Study Goal */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                        What Germany study support do you need?
                      </h2>
                      <p className="mt-1.5 text-sm text-ink-muted">
                        Choose your main focus and target study pathway (study only).
                      </p>
                    </div>

                    <div className="space-y-3" role="radiogroup" aria-label="Enquiry type">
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
                            className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-colors sm:p-5 ${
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

                    <div className="grid gap-5 border-t border-outline-subtle pt-6 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="book-degree"
                          className="block text-sm font-semibold text-ink"
                        >
                          Degree pathway
                        </label>
                        <select
                          id="book-degree"
                          value={degreeLevel}
                          onChange={(e) => setDegreeLevel(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-primary"
                        >
                          {DEGREE_LEVELS.map((level) => (
                            <option key={level} value={level}>
                              {level}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="book-language"
                          className="block text-sm font-semibold text-ink"
                        >
                          Course language
                        </label>
                        <select
                          id="book-language"
                          value={studyLanguage}
                          onChange={(e) => setStudyLanguage(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-primary"
                        >
                          {STUDY_LANGUAGES.map((lang) => (
                            <option key={lang} value={lang}>
                              {lang}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="book-intake"
                          className="block text-sm font-semibold text-ink"
                        >
                          Target intake
                        </label>
                        <select
                          id="book-intake"
                          value={targetIntake}
                          onChange={(e) => setTargetIntake(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-primary"
                        >
                          {TARGET_INTAKES.map((intake) => (
                            <option key={intake} value={intake}>
                              {intake}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: Session Format & Timing */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                        Choose preferred session format &amp; timing
                      </h2>
                      <p className="mt-1.5 text-sm text-ink-muted">
                        Tell us when it suits you best. Final timing is always confirmed by email
                        or call—enquiries are open 24/7, though replies are not promised instantly.
                      </p>
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-ink">
                        Preferred format
                      </span>
                      <div
                        className="mt-2.5 grid gap-3 sm:grid-cols-2"
                        role="radiogroup"
                        aria-label="Session format"
                      >
                        {SESSION_FORMATS.map((fmt) => {
                          const selected = sessionFormat === fmt.value;
                          return (
                            <button
                              key={fmt.value}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => setSessionFormat(fmt.value)}
                              className={`rounded-xl border p-4 text-left transition-colors ${
                                selected
                                  ? 'border-primary bg-primary-soft/60'
                                  : 'border-outline-variant bg-surface hover:border-primary/60'
                              }`}
                            >
                              <p className="font-display text-sm font-bold text-ink">{fmt.value}</p>
                              <p className="mt-1 text-xs text-ink-muted">{fmt.note}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-5 border-t border-outline-subtle pt-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="book-date"
                          className="flex items-center gap-1.5 text-sm font-semibold text-ink"
                        >
                          <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
                          <span>Preferred date</span>
                          <span className="font-normal text-ink-muted">(optional)</span>
                        </label>
                        <input
                          id="book-date"
                          type="date"
                          min={tomorrowIso}
                          value={preferredDate}
                          onChange={(e) => {
                            setPreferredDate(e.target.value);
                            if (errorText) setErrorText(null);
                          }}
                          className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm text-ink focus:border-primary"
                        />
                        <p className="mt-1 text-xs text-ink-muted">
                          Leave blank if your schedule is flexible.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="book-time"
                          className="flex items-center gap-1.5 text-sm font-semibold text-ink"
                        >
                          <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                          <span>Preferred time window</span>
                        </label>
                        <select
                          id="book-time"
                          value={timeWindow}
                          onChange={(e) => setTimeWindow(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-primary"
                        >
                          {TIME_WINDOWS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: Contact Details & Questions */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                        Your contact details &amp; questions
                      </h2>
                      <p className="mt-1.5 text-sm text-ink-muted">
                        Share basic details so your request can be followed up. Do not enter
                        passport numbers, CNIC/ID scans, or bank details.
                      </p>
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-ink">
                        Who is enquiring?
                      </span>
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

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="book-name" className="block text-sm font-semibold text-ink">
                          Full name <span className="text-error">*</span>
                        </label>
                        <input
                          id="book-name"
                          type="text"
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errorText) setErrorText(null);
                          }}
                          placeholder="Your full name"
                          className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="book-email"
                          className="block text-sm font-semibold text-ink"
                        >
                          Email address <span className="text-error">*</span>
                        </label>
                        <input
                          id="book-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errorText) setErrorText(null);
                          }}
                          placeholder="name@example.com"
                          className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="book-phone"
                          className="block text-sm font-semibold text-ink"
                        >
                          Phone / WhatsApp{' '}
                          <span className="font-normal text-ink-muted">(optional)</span>
                        </label>
                        <input
                          id="book-phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errorText) setErrorText(null);
                          }}
                          placeholder="+92 ..."
                          className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary"
                        />
                      </div>

                      <div>
                        <label htmlFor="book-city" className="block text-sm font-semibold text-ink">
                          Your city <span className="font-normal text-ink-muted">(optional)</span>
                        </label>
                        <input
                          id="book-city"
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g., Lahore"
                          className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="book-stage" className="block text-sm font-semibold text-ink">
                        Current academic stage{' '}
                        <span className="font-normal text-ink-muted">(optional)</span>
                      </label>
                      <select
                        id="book-stage"
                        value={educationStage}
                        onChange={(e) => setEducationStage(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-primary"
                      >
                        {EDUCATION_STAGES.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="book-message"
                        className="block text-sm font-semibold text-ink"
                      >
                        Your Germany study questions <span className="text-error">*</span>
                      </label>
                      <textarea
                        id="book-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errorText) setErrorText(null);
                        }}
                        placeholder="Example: I am finishing A-Levels and want to understand whether I need Studienkolleg before applying for an engineering bachelor’s in Germany."
                        className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus:border-primary"
                      />
                      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                        <span>No passport, CNIC, or bank numbers please.</span>
                        <span className="font-mono">
                          {message.trim().length} chars {message.trim().length < 15 ? '(min 15)' : ''}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: Review & Privacy Consent */}
                {step === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                        Review details &amp; confirm privacy consent
                      </h2>
                      <p className="mt-1.5 text-sm text-ink-muted">
                        Double-check everything below before generating your consultation request
                        summary.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Section 1 summary */}
                      <div className="rounded-xl border border-outline-subtle bg-surface-low/60 p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-display text-sm font-bold text-ink">
                            Study pathway
                          </h3>
                          <button
                            type="button"
                            onClick={() => jumpToStep(1)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                        </div>
                        <p className="mt-2 text-sm text-ink">{enquiryType}</p>
                        <p className="mt-1 text-xs text-ink-muted">
                          {degreeLevel} · {studyLanguage} · {targetIntake}
                        </p>
                      </div>

                      {/* Section 2 summary */}
                      <div className="rounded-xl border border-outline-subtle bg-surface-low/60 p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-display text-sm font-bold text-ink">
                            Session preferences
                          </h3>
                          <button
                            type="button"
                            onClick={() => jumpToStep(2)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                        </div>
                        <p className="mt-2 text-sm text-ink">{sessionFormat}</p>
                        <p className="mt-1 text-xs text-ink-muted">
                          {formatReadableDate(preferredDate)} · {timeWindow}
                        </p>
                      </div>

                      {/* Section 3 summary */}
                      <div className="rounded-xl border border-outline-subtle bg-surface-low/60 p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-display text-sm font-bold text-ink">
                            Your details &amp; questions
                          </h3>
                          <button
                            type="button"
                            onClick={() => jumpToStep(3)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                        </div>
                        <p className="mt-2 text-sm text-ink">
                          {fullName} ({whoIsEnquiring})
                          {city.trim() ? ` · ${city.trim()}` : ''}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {email}
                          {phone.trim() ? ` · ${phone.trim()}` : ''}
                          {educationStage !== 'Not specified' ? ` · ${educationStage}` : ''}
                        </p>
                        <p className="mt-3 whitespace-pre-wrap border-t border-outline-subtle pt-3 text-xs leading-relaxed text-ink-muted">
                          {message}
                        </p>
                      </div>
                    </div>

                    {/* Explicit Privacy & Scope Consent Checkbox */}
                    <div className="rounded-xl border border-outline-variant bg-canvas p-4">
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={privacyConsent}
                          onChange={(e) => {
                            setPrivacyConsent(e.target.checked);
                            if (errorText) setErrorText(null);
                          }}
                          className="mt-1 h-4 w-4 shrink-0 rounded border-outline accent-primary"
                        />
                        <span className="text-xs leading-relaxed text-ink-muted">
                          I have not included passport numbers, CNIC/ID scans, or bank details. I
                          understand that this is a{' '}
                          <strong className="font-semibold text-ink">
                            consultation request (not a confirmed appointment)
                          </strong>
                          , that YOUTH RESET provides Germany study-only guidance without admission
                          or visa guarantees, and I have reviewed the draft{' '}
                          <button
                            type="button"
                            onClick={() => setLegalModal('privacy')}
                            className="font-semibold text-primary underline underline-offset-2 hover:text-primary-container"
                          >
                            Privacy Policy
                          </button>{' '}
                          and{' '}
                          <button
                            type="button"
                            onClick={() => setLegalModal('terms')}
                            className="font-semibold text-primary underline underline-offset-2 hover:text-primary-container"
                          >
                            Terms &amp; Conditions
                          </button>
                          .
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Navigation Controls */}
                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-outline-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <span className="text-xs text-ink-muted">Step 1 of 4</span>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
                  >
                    <span>{step < 4 ? 'Continue' : 'Generate consultation request'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right-hand Guidance Checklist Sidebar */}
          <aside className="no-print space-y-5 lg:col-span-4">
            {/* Welcoming Consultation Desk Photography */}
            <figure className="overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-card">
              <ResilientImage
                src={SITE_CONFIG.assets.advisorDeskImageUrl}
                alt={SITE_CONFIG.assets.advisorDeskImageAlt}
                fallbackVariant="advisory"
                fallbackCaption="Prepared for calm one-on-one consultations"
                className="h-48 w-full object-cover"
              />
              <figcaption className="border-t border-outline-subtle bg-surface px-4 py-3 text-xs text-ink-muted">
                Calm, student-and-family-friendly Germany study planning.{' '}
                <span className="italic">(Illustrative studio photo.)</span>
              </figcaption>
            </figure>

            <div className="rounded-2xl border border-outline-variant bg-surface p-6 shadow-card">
              <div className="flex items-center gap-2 text-primary">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-ink">
                  What to keep handy
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-ink-muted">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Whether you are aiming for Bachelor’s, Master’s, or Studienkolleg.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Any German degree titles you spotted on DAAD (daad.de).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>Questions parents or family members would like clarified together.</span>
                </li>
              </ul>

              <div className="mt-5 border-t border-outline-subtle pt-4 text-xs text-ink-muted">
                <p className="font-semibold text-ink">Pricing &amp; scope</p>
                <p className="mt-1">{SITE_CONFIG.pricingNote} — confirmed before any commitment.</p>
              </div>
            </div>

            <div className="rounded-2xl border border-outline-variant bg-surface-low p-6">
              <div className="flex items-start gap-2.5 text-secondary">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-bold text-ink">Privacy reminder</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    Never share passport scans, CNIC numbers, or bank records through this website.
                    Your request stays in your browser until you send it yourself via email.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="font-semibold text-primary hover:underline"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="font-semibold text-primary hover:underline"
                >
                  Terms &amp; Conditions
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-outline-variant bg-surface p-5 text-xs text-ink-muted">
              <div className="flex items-center gap-2 font-semibold text-ink">
                <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>24/7 enquiry availability</span>
              </div>
              <p className="mt-1.5 leading-relaxed">
                Based in {SITE_CONFIG.location.city}. Submit requests anytime—response times may
                vary.
              </p>
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-10 max-w-[1160px] px-5 sm:px-8">
          <DecisionDisclaimer compact />
        </div>
      </section>

      {/* Inline Legal Modal so users never lose form progress */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-outline-subtle px-6 py-4">
              <h2 id="legal-modal-title" className="font-display text-lg font-bold text-ink">
                {legalModal === 'privacy'
                  ? 'Privacy Policy (Draft)'
                  : 'Terms and Conditions (Draft)'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal document preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-low hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-5 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-ink-muted">
              {activeLegalSections.map((sec) => (
                <div key={sec.id}>
                  <h3 className="font-display text-sm font-bold text-ink">{sec.title}</h3>
                  <div className="mt-1.5 space-y-2 text-xs leading-relaxed">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-outline-subtle bg-surface-low px-6 py-3.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  const target = legalModal;
                  setLegalModal(null);
                  onNavigate(target);
                }}
                className="font-semibold text-primary hover:underline"
              >
                Open full page
              </button>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-lg bg-primary px-4 py-2 font-semibold text-on-primary hover:bg-primary-container"
              >
                Back to booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
