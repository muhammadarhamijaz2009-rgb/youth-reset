import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { DecisionDisclaimer, PlaceholderNotice } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { buildEmailHref, buildWhatsAppHref, SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

const CONTACT_DRAFT_KEY = 'youth_reset_contact_draft_v1';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

interface ContactFormValues {
  name: string;
  contactInfo: string;
  studyInterest: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  contactInfo?: string;
  studyInterest?: string;
  message?: string;
  consent?: string;
}

function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = trimmed.replace(/[\s()+-]/g, '');
  const phonePattern = /^\d{7,15}$/;
  return emailPattern.test(trimmed) || phonePattern.test(phoneDigits);
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    contactInfo: '',
    studyInterest: 'Germany university admission guidance',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [consent, setConsent] = useState(false);
  const [draftHydrated, setDraftHydrated] = useState(false);
  const [hasSavedDraft, setHasSavedDraft] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [submittedPreview, setSubmittedPreview] = useState<ContactFormValues | null>(null);
  const [copiedKey, setCopiedKey] = useState<'email' | 'message' | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONTACT_DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ContactFormValues>;
        if (parsed && typeof parsed === 'object') {
          setValues({
            name: typeof parsed.name === 'string' ? parsed.name : '',
            contactInfo: typeof parsed.contactInfo === 'string' ? parsed.contactInfo : '',
            studyInterest:
              typeof parsed.studyInterest === 'string' && parsed.studyInterest
                ? parsed.studyInterest
                : 'Germany university admission guidance',
            message: typeof parsed.message === 'string' ? parsed.message : '',
          });
          if (parsed.name || parsed.contactInfo || parsed.message) {
            setHasSavedDraft(true);
          }
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setDraftHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!draftHydrated || status === 'success') return;
    try {
      window.localStorage.setItem(CONTACT_DRAFT_KEY, JSON.stringify(values));
      setHasSavedDraft(Boolean(values.name || values.contactInfo || values.message));
    } catch {
      // Ignore storage quota errors
    }
  }, [draftHydrated, status, values]);

  const clearDraft = () => {
    setValues({
      name: '',
      contactInfo: '',
      studyInterest: 'Germany university admission guidance',
      message: '',
    });
    setConsent(false);
    setErrors({});
    setHasSavedDraft(false);
    try {
      window.localStorage.removeItem(CONTACT_DRAFT_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const copyToClipboard = async (text: string, key: 'email' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  const buildMailtoHref = (data: ContactFormValues) => {
    const subject = `YOUTH RESET Enquiry: ${data.studyInterest}`;
    const body = [
      `Name: ${data.name}`,
      `Email / Phone: ${data.contactInfo}`,
      `Topic: ${data.studyInterest}`,
      '',
      'Message:',
      data.message,
    ].join('\n');
    return buildEmailHref(subject, body);
  };

  const buildPlainMessage = (data: ContactFormValues) =>
    [
      `To: ${SITE_CONFIG.contact.email}`,
      `Subject: YOUTH RESET Enquiry — ${data.studyInterest}`,
      `Name: ${data.name}`,
      `Reply contact: ${data.contactInfo}`,
      '',
      data.message,
    ].join('\n');

  const validate = (): ContactFormErrors => {
    const next: ContactFormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!values.contactInfo.trim()) {
      next.contactInfo = 'Please provide an email address or phone number.';
    } else if (!isValidEmailOrPhone(values.contactInfo)) {
      next.contactInfo = 'Enter a valid email address or phone number (7–15 digits).';
    }
    if (!values.studyInterest.trim()) {
      next.studyInterest = 'Please choose an area of interest.';
    }
    if (values.message.trim().length < 15) {
      next.message = 'Please include a short message (at least 15 characters).';
    }
    if (!consent) {
      next.consent = 'Please confirm the privacy and study-only scope notice before continuing.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = validationErrors.name
        ? 'contact-name'
        : validationErrors.contactInfo
          ? 'contact-info'
          : validationErrors.message
            ? 'contact-message'
            : validationErrors.consent
              ? 'contact-consent'
              : null;
      if (firstErrorField) {
        document.getElementById(firstErrorField)?.focus();
      }
      return;
    }

    setStatus('submitting');
    window.setTimeout(() => {
      setSubmittedPreview({ ...values });
      setStatus('success');
      setValues({
        name: '',
        contactInfo: '',
        studyInterest: 'Germany university admission guidance',
        message: '',
      });
      setConsent(false);
      setHasSavedDraft(false);
      try {
        window.localStorage.removeItem(CONTACT_DRAFT_KEY);
      } catch {
        // Ignore storage errors
      }
    }, 600);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Reach out with your questions anytime."
        description="Whether you are a student exploring options or a family member helping plan ahead, send a short message. Availability is open 24 hours a day, seven days a week; response times may vary."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-9">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-ink">Send an enquiry</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Please share only general enquiry details. Do not submit passport numbers, ID
                    scans, or financial records through this form.
                  </p>
                </div>
                {hasSavedDraft && status !== 'success' && (
                  <button
                    type="button"
                    onClick={clearDraft}
                    className="shrink-0 text-xs font-semibold text-primary hover:underline"
                  >
                    Clear draft
                  </button>
                )}
              </div>
              {hasSavedDraft && status !== 'success' && (
                <p className="mt-3 rounded-lg bg-surface-low/80 px-3 py-1.5 text-xs text-ink-muted">
                  Your message draft is auto-saved locally on this device and updates as you type.
                </p>
              )}

              {status === 'success' && submittedPreview ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-success/35 bg-success-soft p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        Your message is ready to send via email
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        Thank you,{' '}
                        <span className="font-semibold text-ink">{submittedPreview.name}</span>. Click
                        below to open your email app pre-filled to{' '}
                        <span className="font-semibold text-ink">{SITE_CONFIG.contact.email}</span>,
                        or copy the message and paste it into your email app directly.
                      </p>
                      <dl className="mt-4 space-y-1 text-xs text-ink-muted">
                        <div>
                          <dt className="inline font-semibold text-ink">Interest: </dt>
                          <dd className="inline">{submittedPreview.studyInterest}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-ink">Reply contact: </dt>
                          <dd className="inline">{submittedPreview.contactInfo}</dd>
                        </div>
                      </dl>
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <a
                          href={buildMailtoHref(submittedPreview)}
                          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Send via email app</span>
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            void copyToClipboard(buildPlainMessage(submittedPreview), 'message')
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                        >
                          {copiedKey === 'message' ? (
                            <>
                              <Check className="h-4 w-4 text-success" aria-hidden="true" />
                              <span>Copied message</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copy message</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setStatus('idle')}
                          className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:border-primary hover:text-primary"
                        >
                          Write another message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-ink"
                    >
                      Full name <span className="text-error">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className={`mt-1.5 w-full rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 transition-colors ${
                        errors.name
                          ? 'border-error focus-visible:outline-error'
                          : 'border-outline-variant focus:border-primary'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-sm font-semibold text-ink"
                    >
                      Email address or phone number <span className="text-error">*</span>
                    </label>
                    <input
                      id="contact-info"
                      name="contactInfo"
                      type="text"
                      value={values.contactInfo}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, contactInfo: e.target.value }));
                        if (errors.contactInfo) {
                          setErrors((prev) => ({ ...prev, contactInfo: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.contactInfo)}
                      aria-describedby={errors.contactInfo ? 'contact-info-error' : undefined}
                      placeholder="name@example.com or phone number"
                      className={`mt-1.5 w-full rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 transition-colors ${
                        errors.contactInfo
                          ? 'border-error focus-visible:outline-error'
                          : 'border-outline-variant focus:border-primary'
                      }`}
                    />
                    {errors.contactInfo && (
                      <p
                        id="contact-info-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.contactInfo}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-sm font-semibold text-ink"
                    >
                      Study or guidance interest <span className="text-error">*</span>
                    </label>
                    <select
                      id="contact-interest"
                      name="studyInterest"
                      value={values.studyInterest}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, studyInterest: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-ink transition-colors focus:border-primary"
                    >
                      <option value="Germany university admission guidance">
                        Germany university admission guidance (bachelor’s / master’s)
                      </option>
                      <option value="Studienkolleg / foundation planning">
                        Studienkolleg / foundation pathway (Germany)
                      </option>
                      <option value="Germany student visa process guidance">
                        Germany student visa process guidance (study only)
                      </option>
                      <option value="Both German admissions & student visa">
                        Both German admissions and study visa guidance
                      </option>
                      <option value="General family enquiry (study only)">
                        General family enquiry (Germany study only)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-ink"
                    >
                      Message <span className="text-error">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Share where you are in the process and what you would like help understanding..."
                      className={`mt-1.5 w-full rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 transition-colors ${
                        errors.message
                          ? 'border-error focus-visible:outline-error'
                          : 'border-outline-variant focus:border-primary'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Privacy & Scope Consent */}
                  <div className="rounded-xl border border-outline-subtle bg-canvas p-4">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        id="contact-consent"
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                        }}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                        className="mt-1 h-4 w-4 shrink-0 rounded border-outline accent-primary"
                      />
                      <span className="text-xs leading-relaxed text-ink-muted">
                        I have not included passport, CNIC/ID, or bank details. I acknowledge this
                        enquiry is strictly for Germany study pathways (no guarantees) and have
                        reviewed the draft{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('privacy')}
                          className="font-semibold text-primary underline underline-offset-2 hover:text-primary-container"
                        >
                          Privacy Policy
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('terms')}
                          className="font-semibold text-primary underline underline-offset-2 hover:text-primary-container"
                        >
                          Terms
                        </button>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p
                        id="contact-consent-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-error"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.consent}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Preparing enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit enquiry</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <p className="text-xs text-ink-muted">
                      Prepares a direct email to {SITE_CONFIG.contact.email}.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Location, Availability & Placeholders */}
          <div className="space-y-6 lg:col-span-5">
            {/* Location section — Lahore, Pakistan ONLY, no invented street address or map pin */}
            <section
              aria-label="Location"
              className="overflow-hidden rounded-2xl border border-outline-variant bg-surface"
            >
              <ResilientImage
                src={SITE_CONFIG.assets.consultationOfficeImageUrl}
                alt={SITE_CONFIG.assets.consultationOfficeImageAlt}
                fallbackVariant="advisory"
                fallbackCaption="Illustrative consultation space"
                className="h-44 w-full border-b border-outline-subtle object-cover"
              />
              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-primary">
                  <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-ink">Location</h2>
                </div>
                <p className="mt-3 font-display text-2xl font-bold text-ink">
                  {SITE_CONFIG.location.city}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  No street address has been supplied yet, and no map pin is displayed to avoid
                  showing an unverified location. (Photo above is an illustrative studio preview.)
                </p>
                <div className="mt-4 rounded-lg border border-dashed border-outline bg-surface-low p-3.5">
                  <p className="text-xs font-medium text-ink-muted">Address slot (editable):</p>
                  <p className="placeholder-token mt-1 text-xs font-semibold text-primary">
                    {SITE_CONFIG.location.streetAddress}
                  </p>
                </div>
              </div>
            </section>

            {/* Availability */}
            <section
              aria-label="Availability"
              className="rounded-2xl border border-outline-variant bg-surface p-6 sm:p-7"
            >
              <div className="flex items-center gap-2.5 text-primary">
                <Clock className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-ink">Availability</h2>
              </div>
              <p className="mt-3 font-display text-base font-semibold text-ink">
                {SITE_CONFIG.availability.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {SITE_CONFIG.availability.note}
              </p>
            </section>

            {/* Direct Contact Channels */}
            <section
              aria-label="Direct contact channels"
              className="rounded-2xl border border-outline-variant bg-surface p-6 shadow-card sm:p-7"
            >
              <h2 className="font-display text-lg font-bold text-ink">Direct contact channels</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {SITE_CONFIG.contact.isPlaceholderEmail
                  ? 'A demo placeholder email is shown below until verified details are added. Phone, WhatsApp, and social links activate automatically once provided.'
                  : 'Email us directly with your Germany study questions. Phone and WhatsApp slots become active call/chat links once verified numbers are provided.'}
              </p>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <dt className="text-xs font-medium text-ink-muted">
                      Email{' '}
                      {SITE_CONFIG.contact.isPlaceholderEmail
                        ? '(demo placeholder — replace before launch)'
                        : '(direct)'}
                    </dt>
                    <dd className="mt-0.5 break-all font-semibold text-primary">
                      {SITE_CONFIG.contact.emailHref ? (
                        <a
                          href={SITE_CONFIG.contact.emailHref}
                          className="underline-offset-4 hover:underline"
                        >
                          {SITE_CONFIG.contact.email}
                        </a>
                      ) : (
                        SITE_CONFIG.contact.email
                      )}
                    </dd>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SITE_CONFIG.contact.emailHref && (
                        <a
                          href={SITE_CONFIG.contact.emailHref}
                          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-container"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Email now</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => void copyToClipboard(SITE_CONFIG.contact.email, 'email')}
                        className="inline-flex items-center gap-1.5 rounded-md border border-outline-variant bg-surface-low px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                      >
                        {copiedKey === 'email' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-outline-subtle pt-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-ink-muted">Phone</dt>
                    <dd className="placeholder-token break-all font-semibold text-ink">
                      {SITE_CONFIG.contact.phoneHref ? (
                        <a
                          href={SITE_CONFIG.contact.phoneHref}
                          className="font-sans text-primary hover:underline"
                        >
                          {SITE_CONFIG.contact.phone}
                        </a>
                      ) : (
                        SITE_CONFIG.contact.phone
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-ink-muted">WhatsApp</dt>
                    <dd className="placeholder-token break-all font-semibold text-ink">
                      {buildWhatsAppHref('Assalam-o-Alaikum, I have a question about studying in Germany.') ? (
                        <a
                          href={
                            buildWhatsAppHref(
                              'Assalam-o-Alaikum, I have a question about studying in Germany.',
                            )!
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-sans text-primary hover:underline"
                        >
                          {SITE_CONFIG.contact.whatsapp}
                        </a>
                      ) : (
                        SITE_CONFIG.contact.whatsapp
                      )}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-outline-subtle pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <Share2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>
                    {SITE_CONFIG.social.instagramHref || SITE_CONFIG.social.facebookHref
                      ? 'Social links'
                      : 'Social links (inactive until verified)'}
                  </span>
                </div>
                <dl className="mt-3 space-y-2 text-xs">
                  <div>
                    <dt className="text-ink-muted">Instagram</dt>
                    <dd className="placeholder-token break-all font-medium text-ink">
                      {SITE_CONFIG.social.instagramHref ? (
                        <a
                          href={SITE_CONFIG.social.instagramHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-sans text-primary hover:underline"
                        >
                          {SITE_CONFIG.social.instagram}
                        </a>
                      ) : (
                        SITE_CONFIG.social.instagram
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Facebook</dt>
                    <dd className="placeholder-token break-all font-medium text-ink">
                      {SITE_CONFIG.social.facebookHref ? (
                        <a
                          href={SITE_CONFIG.social.facebookHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-sans text-primary hover:underline"
                        >
                          {SITE_CONFIG.social.facebook}
                        </a>
                      ) : (
                        SITE_CONFIG.social.facebook
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            <PlaceholderNotice
              title="Looking for a guided step-by-step request?"
              description="Use the consultation request page to outline your enquiry type, contact details, and questions before submitting."
            />
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary-soft/50"
            >
              <span>Go to Book a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1200px] px-5 sm:px-8">
          <DecisionDisclaimer compact />
        </div>
      </section>
    </div>
  );
}
