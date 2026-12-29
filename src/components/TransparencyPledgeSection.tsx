import {
  ArrowRight,
  Clock,
  ExternalLink,
  FileCheck2,
  MapPin,
  ShieldCheck,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { OFFICIAL_GERMAN_PORTALS } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import type { PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

interface SectionNavProps {
  onNavigate: (route: PageRoute, enquiryPreset?: string) => void;
}

const TRANSPARENCY_PILLARS = [
  {
    index: '01',
    icon: ShieldCheck,
    title: 'Zero shortcuts, official routes only',
    description:
      'Every university application and student visa checklist follows published German procedures—never informal middlemen, backdoor claims, or fabricated paperwork.',
  },
  {
    index: '02',
    icon: FileCheck2,
    title: 'Verify every requirement yourself',
    description:
      'We point students and parents directly to primary German portals (.de) so you can double-check eligibility, intake dates, and visa rules independently.',
  },
  {
    index: '03',
    icon: Wallet,
    title: 'Upfront clarity on fees and scope',
    description:
      'Service scope and fee details are confirmed directly before you commit (“Contact us for details”). Official university, uni-assist, and embassy fees are always paid directly to official authorities.',
  },
  {
    index: '04',
    icon: UserCheck,
    title: 'Your documents stay under your control',
    description:
      'Never upload passport scans, CNIC, or bank statements to public enquiry forms. Sensitive records stay offline until submitted through official portals.',
  },
] as const;

export function TransparencyPledgeSection() {
  return (
    <section
      id="transparency"
      className="scroll-mt-20 border-t border-outline-subtle bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left editorial statement */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.08em] text-secondary">
              Our commitment to families
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Legal, transparent, and strictly free from false promises.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              Students and parents in Pakistan deserve honest guidance—not vague guarantees or
              hidden agent markups. Our entire process is built around published German rules,
              written checklists, and clear boundaries from day one.
            </p>

            {/* Direct official portal verification card */}
            <div className="mt-8 rounded-2xl border border-outline-subtle bg-canvas p-6">
              <p className="font-display text-sm font-bold text-ink">
                Verify rules directly on official German portals
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                Independent external sources (unaffiliated with {SITE_CONFIG.businessName}). Always
                confirm current blocked account rules, fees, and checklists here:
              </p>
              <ul className="mt-4 divide-y divide-outline-subtle text-xs">
                {OFFICIAL_GERMAN_PORTALS.map((portal) => (
                  <li key={portal.id} className="py-2.5 first:pt-0 last:pb-0">
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 font-semibold text-primary transition-colors hover:text-primary-container"
                    >
                      <span>{portal.name}</span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-ink-muted">
                        <span>{portal.domain}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 2x2 structured pledge grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {TRANSPARENCY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.index}
                  className="flex flex-col rounded-2xl border border-outline-subtle bg-canvas p-6 transition-colors duration-150 hover:border-outline-variant sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-on-primary">
                      <Icon className="h-5 w-5 text-secondary-container" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-secondary">
                      {item.index}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ConsultationDeskSection({ onNavigate }: SectionNavProps) {
  return (
    <section
      id="consultation-desk"
      className="scroll-mt-20 border-t border-outline-subtle bg-surface-low/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-stretch overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-elevated lg:grid-cols-12">
          {/* Office showcase photo */}
          <div className="relative lg:col-span-6">
            <ResilientImage
              src={SITE_CONFIG.assets.consultationOfficeImageUrl}
              alt={SITE_CONFIG.assets.consultationOfficeImageAlt}
              fallbackVariant="advisory"
              fallbackCaption="Focused consultation setting"
              loading="lazy"
              className="h-64 w-full object-cover sm:h-80 lg:h-full"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 pb-4 pt-10 text-xs text-white/90 sm:px-6">
              Illustrative consultation office preview — verified address to be added before launch.
            </div>
          </div>

          {/* Appointment & desk details */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-secondary">
                Direct appointments · {SITE_CONFIG.location.city}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
                Plan your Germany study roadmap one-on-one
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                Start with a calm consultation request covering your study level, target intake, and
                questions—whether you are applying on your own or planning together with your
                parents.
              </p>

              <dl className="mt-7 space-y-3.5 border-t border-outline-subtle pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Location</dt>
                    <dd className="text-ink-muted">
                      {SITE_CONFIG.location.city} · Online-first advising &amp; appointments
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Enquiry desk</dt>
                    <dd className="text-ink-muted">
                      Open 24/7 for online enquiries and booking requests (response times vary)
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Consultation fees</dt>
                    <dd className="text-ink-muted">{SITE_CONFIG.pricingNote}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
              >
                <span>Book a consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-outline-variant bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                Contact details
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
