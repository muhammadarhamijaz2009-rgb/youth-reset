import { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  Compass,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { buildWhatsAppHref } from '../data/siteConfig';
import type { PageRoute } from '../types';

interface GermanyStudyToolsProps {
  onNavigate: (route: PageRoute, enquiryPreset?: string) => void;
}

type DegreeGoal = 'bachelors' | 'studienkolleg' | 'masters';
type TrackLanguage = 'english' | 'german' | 'both';
type EnglishPrep = 'test_ready' | 'moi_check' | 'planning';

const KEY_TERMS_GLOSSARY = [
  {
    id: 'uni-assist-vpd',
    term: 'uni-assist & VPD',
    summary:
      'Many German universities evaluate foreign school or degree transcripts through uni-assist. Some issue a VPD (Vorprüfungsdokumentation) that you then upload to the university’s own portal.',
    officialCheck: 'uni-assist.de',
    url: 'https://www.uni-assist.de/en/',
  },
  {
    id: 'anabin',
    term: 'Anabin (H+ / Degree Check)',
    summary:
      'Official German database used to review how international universities and school certificates align with Germany’s higher education access rules.',
    officialCheck: 'anabin.kmk.org',
    url: 'https://anabin.kmk.org/',
  },
  {
    id: 'moi-vs-ielts',
    term: 'MOI Letter vs IELTS / TOEFL',
    summary:
      'Some English-taught programs accept a Medium of Instruction (MOI) letter, while many strictly require an official standardized test. Always check each course page directly.',
    officialCheck: 'daad.de',
    url: 'https://www.daad.de/en/',
  },
  {
    id: 'sop-cv',
    term: 'Motivation Letter & Academic CV',
    summary:
      'Clear, tailored written documents explaining your academic background and exact reasons for choosing the German degree curriculum—keep formats concise and truthful.',
    officialCheck: 'daad.de',
    url: 'https://www.daad.de/en/',
  },
  {
    id: 'blocked-account',
    term: 'Blocked Account (Sperrkonto)',
    summary:
      'Proof of financial resources commonly required for Germany’s national student visa. Because the required yearly figure can change, always confirm the latest amount on official portals.',
    officialCheck: 'pakistan.diplo.de',
    url: 'https://pakistan.diplo.de/',
  },
  {
    id: 'interview-prep',
    term: 'Visa Checklist & Interview Prep',
    summary:
      'National student visa procedures require organizing admission records, language evidence, insurance, and clear study-plan answers using the latest embassy checklist.',
    officialCheck: 'auswaertiges-amt.de',
    url: 'https://www.auswaertiges-amt.de/en',
  },
] as const;

export function GermanyStudyToolsSection({ onNavigate }: GermanyStudyToolsProps) {
  const [degreeGoal, setDegreeGoal] = useState<DegreeGoal>('masters');
  const [languageTrack, setLanguageTrack] = useState<TrackLanguage>('english');
  const [englishPrep, setEnglishPrep] = useState<EnglishPrep>('planning');

  const getRoadmapNotes = (): string[] => {
    const notes: string[] = [];

    if (degreeGoal === 'bachelors') {
      notes.push(
        'Check whether your 12-year school qualification gives direct university access or requires Studienkolleg on anabin.kmk.org.',
      );
    } else if (degreeGoal === 'studienkolleg') {
      notes.push(
        'Compare official state Studienkolleg tracks (T, M, W, G, S) and confirm required German proficiency levels directly on each college page.',
      );
    } else {
      notes.push(
        'Match your bachelor’s credit hours and core modules against published German master’s prerequisites inside DAAD and course handbooks.',
      );
    }

    if (languageTrack === 'english') {
      notes.push(
        'Filter for English-taught programs on DAAD and confirm whether your chosen courses accept MOI or require IELTS/TOEFL.',
      );
    } else if (languageTrack === 'german') {
      notes.push(
        'Plan a steady A1 → B2/C1 German language timeline and check accepted certificates (such as TestDaF, DSH, or Goethe) on each university site.',
      );
    } else {
      notes.push(
        'Keep separate shortlists for English- and German-taught courses so you track each portal route (direct vs uni-assist/VPD) accurately.',
      );
    }

    if (englishPrep === 'moi_check') {
      notes.push(
        'Never assume an MOI letter replaces IELTS everywhere—verify accepted proof on each program’s official admission page before deadlines.',
      );
    } else if (englishPrep === 'test_ready') {
      notes.push(
        'Check score validity dates and whether applications go through uni-assist, VPD, or a direct university portal.',
      );
    } else {
      notes.push(
        'Allow time for language preparation before the earliest winter or summer intake deadline, and read pakistan.diplo.de for current study visa rules.',
      );
    }

    return notes;
  };

  const degreeLabelMap: Record<DegreeGoal, string> = {
    bachelors: 'Bachelor’s degree',
    studienkolleg: 'Studienkolleg / foundation',
    masters: 'Master’s degree',
  };

  const languageLabelMap: Record<TrackLanguage, string> = {
    english: 'English-taught',
    german: 'German-taught',
    both: 'Exploring both',
  };

  const prepLabelMap: Record<EnglishPrep, string> = {
    test_ready: 'Test score ready / booked',
    moi_check: 'Checking MOI eligibility',
    planning: 'Still planning tests',
  };

  const whatsappSummary = [
    'Assalam-o-Alaikum, I used the Germany Profile Quick-Check on the YOUTH RESET website.',
    `Goal: ${degreeLabelMap[degreeGoal]}`,
    `Language track: ${languageLabelMap[languageTrack]}`,
    `Language proof: ${prepLabelMap[englishPrep]}`,
    'Please guide me on the next official steps.',
  ].join('\n');

  const whatsappHref = buildWhatsAppHref(whatsappSummary);
  const roadmapNotes = getRoadmapNotes();

  return (
    <section
      id="profile-checker"
      className="scroll-mt-20 border-t border-outline-subtle bg-surface-low/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* 1. Interactive Profile & Eligibility Quick-Checker */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-secondary">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.08em]">
                Interactive study roadmap
              </p>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Quick Germany profile planner
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Pick your current study goal, preferred language, and test stage to generate a
              practical, honest checklist—no fake admission percentages, just official steps to
              verify next.
            </p>

            {/* Controls */}
            <div className="mt-7 space-y-5 rounded-2xl border border-outline-variant bg-surface p-6 shadow-card">
              <div>
                <p className="text-xs font-semibold text-ink">1. Target study level</p>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      ['bachelors', 'Bachelor’s'],
                      ['studienkolleg', 'Studienkolleg'],
                      ['masters', 'Master’s'],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setDegreeGoal(value)}
                      className={`whitespace-nowrap rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                        degreeGoal === value
                          ? 'border-primary bg-primary text-on-primary'
                          : 'border-outline-variant bg-canvas text-ink-muted hover:border-primary hover:text-primary'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-ink">2. Preferred teaching language</p>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      ['english', 'English'],
                      ['german', 'German'],
                      ['both', 'Compare both'],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setLanguageTrack(value)}
                      className={`whitespace-nowrap rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                        languageTrack === value
                          ? 'border-primary bg-primary text-on-primary'
                          : 'border-outline-variant bg-canvas text-ink-muted hover:border-primary hover:text-primary'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-ink">3. Language test / MOI stage</p>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(
                    [
                      ['test_ready', 'Test ready'],
                      ['moi_check', 'MOI check'],
                      ['planning', 'Still planning'],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setEnglishPrep(value)}
                      className={`whitespace-nowrap rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                        englishPrep === value
                          ? 'border-primary bg-primary text-on-primary'
                          : 'border-outline-variant bg-canvas text-ink-muted hover:border-primary hover:text-primary'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Live tailored roadmap output */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-outline-variant bg-surface p-7 shadow-elevated sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-outline-subtle pb-4">
                <div>
                  <p className="text-xs font-semibold text-secondary">Suggested starting focus</p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                    {degreeLabelMap[degreeGoal]} · {languageLabelMap[languageTrack]}
                  </h3>
                </div>
                <span className="text-xs font-medium text-ink-muted">
                  {prepLabelMap[englishPrep]}
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {roadmapNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-success-soft text-success">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <p className="text-sm leading-relaxed text-ink">{note}</p>
                  </li>
                ))}
              </ul>

              <p className="mt-6 rounded-xl border border-outline-subtle bg-canvas p-4 text-xs leading-relaxed text-ink-muted">
                This quick planner is for general study orientation only—always confirm exact
                eligibility, blocked account rules, language certificates, and deadlines on official
                German university websites and <strong className="text-ink">pakistan.diplo.de</strong>.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onNavigate('book', 'Germany university admission guidance')}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
                >
                  <span>Book 1-on-1 review</span>
                  <ArrowRight className="h-4 w-4 text-secondary-container" aria-hidden="true" />
                </button>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-success px-5 py-3 text-sm font-semibold text-on-primary transition-colors hover:opacity-95"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Key Germany Study Terms (VPD, Anabin, MOI, Sperrkonto, Interview Prep) */}
        <div className="mt-16 border-t border-outline-subtle pt-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-secondary">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.08em]">
                Key Germany application terms
              </p>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
              Plain-language guide to common requirements
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {KEY_TERMS_GLOSSARY.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface p-6 shadow-card"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{item.term}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 border-t border-outline-subtle pt-3 text-xs font-semibold text-primary transition-colors hover:text-primary-container"
                >
                  <span>Verify on {item.officialCheck}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
