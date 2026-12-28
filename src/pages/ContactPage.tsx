import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { DecisionDisclaimer, PlaceholderNotice } from '../components/NoticeBlocks';
import { PageHeader } from '../components/PageHeader';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';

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
    studyInterest: 'University admission guidance',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [submittedPreview, setSubmittedPreview] = useState<ContactFormValues | null>(null);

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
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');
    window.setTimeout(() => {
      setSubmittedPreview({ ...values });
      setStatus('success');
      setValues({
        name: '',
        contactInfo: '',
        studyInterest: 'University admission guidance',
        message: '',
      });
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
            <div className="rounded-2xl border border-outline-variant bg-surface p-6 shadow-[var(--shadow-card)] sm:p-9">
              <h2 className="font-display text-2xl font-bold text-ink">Send an enquiry</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Please share only general enquiry details. Do not submit passport numbers, ID
                scans, or financial records through this form.
              </p>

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
                        Enquiry preview recorded
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        Thank you, <span className="font-semibold text-ink">{submittedPreview.name}</span>.
                        Because verified contact channels and a live mail backend are not yet
                        connected on this preview, your message has not been sent externally. Connect
                        a live form endpoint before launch.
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
                      <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="mt-5 inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                      >
                        Send another message
                      </button>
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
                      <option value="University admission guidance">
                        University admission guidance
                      </option>
                      <option value="Visa process guidance">Visa process guidance</option>
                      <option value="Both admissions and visa guidance">
                        Both admissions and visa guidance
                      </option>
                      <option value="General question (student or family)">
                        General question (student or family)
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
                      Preview form only — connect backend before launch.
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
              className="rounded-2xl border border-outline-variant bg-surface p-6 sm:p-7"
            >
              <div className="flex items-center gap-2.5 text-primary">
                <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-ink">Location</h2>
              </div>
              <p className="mt-3 font-display text-2xl font-bold text-ink">
                {SITE_CONFIG.location.city}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                No street address has been supplied yet, and no map pin is displayed to avoid
                showing an unverified location.
              </p>
              <div className="mt-4 rounded-lg border border-dashed border-outline bg-surface-low p-3.5">
                <p className="text-xs font-medium text-ink-muted">Address slot (editable):</p>
                <p className="placeholder-token mt-1 text-xs font-semibold text-primary">
                  {SITE_CONFIG.location.streetAddress}
                </p>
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

            {/* Placeholder Contact Channels */}
            <section
              aria-label="Direct contact channels"
              className="rounded-2xl border border-dashed border-outline bg-surface p-6 sm:p-7"
            >
              <h2 className="font-display text-lg font-bold text-ink">
                Direct channels (pre-launch placeholders)
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                Replace these exact placeholders in <span className="font-mono">siteConfig.ts</span>{' '}
                before publishing. Links remain inactive until verified.
              </p>
              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-ink-muted">Phone</dt>
                    <dd className="placeholder-token break-all font-semibold text-ink">
                      {SITE_CONFIG.contact.phone}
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
                      {SITE_CONFIG.contact.whatsapp}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-ink-muted">Email</dt>
                    <dd className="placeholder-token break-all font-semibold text-ink">
                      {SITE_CONFIG.contact.email}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-outline-subtle pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <Share2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>Social links (inactive until verified)</span>
                </div>
                <dl className="mt-3 space-y-2 text-xs">
                  <div>
                    <dt className="text-ink-muted">Instagram</dt>
                    <dd className="placeholder-token break-all font-medium text-ink">
                      {SITE_CONFIG.social.instagram}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Facebook</dt>
                    <dd className="placeholder-token break-all font-medium text-ink">
                      {SITE_CONFIG.social.facebook}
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
