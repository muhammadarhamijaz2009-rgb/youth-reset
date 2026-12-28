import type {
  ArticleItem,
  DestinationOption,
  DocumentCategory,
  FaqItem,
  JourneyStep,
  LegalSection,
  OfficialPortal,
  ParentPillar,
  PreparationChecklistGroup,
  ReadinessQuestion,
  RouteMeta,
  ScopeComparison,
  ServiceDetail,
  StoryPlaceholder,
  StudyField,
  StudyStage,
  TeamPlaceholder,
  TimelinePhase,
} from '../types';
import { SITE_CONFIG } from './siteConfig';

export const ROUTES: RouteMeta[] = [
  {
    id: 'home',
    label: 'Home',
    title: 'YOUTH RESET — Germany University Admission & Study Visa Guidance',
    description:
      'Clear guidance for students and families planning German university admissions and student visa preparation (study pathways only).',
    hash: '#/',
  },
  {
    id: 'about',
    label: 'About YOUTH RESET',
    title: 'About YOUTH RESET — Germany Study Guidance in Lahore, Pakistan',
    description:
      'Learn how YOUTH RESET supports students and families with organized, transparent Germany university admission and student visa guidance.',
    hash: '#/about',
  },
  {
    id: 'services',
    label: 'Services',
    title: 'Services — Germany Admissions & Study Visa Guidance | YOUTH RESET',
    description:
      'Explore YOUTH RESET’s two study-only areas of support: German university admission guidance and Germany student visa process guidance.',
    hash: '#/services',
  },
  {
    id: 'stories',
    label: 'Student Stories',
    title: 'Student Stories & Testimonials | YOUTH RESET',
    description:
      'Placeholder space ready for genuine, approved student and family testimonials once verified.',
    hash: '#/stories',
  },
  {
    id: 'resources',
    label: 'Resources',
    title: 'Germany Study Blog & Resources | YOUTH RESET',
    description:
      'Practical planning guides for German university admissions, uni-assist/portal readiness, document organization, and study visa preparation.',
    hash: '#/resources',
  },
  {
    id: 'faqs',
    label: 'FAQs',
    title: 'FAQs — Studying in Germany & Study Visas | YOUTH RESET',
    description:
      'Honest answers about Germany study-only guidance, what to prepare, 24/7 enquiry availability, and how official decisions are made.',
    hash: '#/faqs',
  },
  {
    id: 'contact',
    label: 'Contact',
    title: 'Contact YOUTH RESET — Lahore, Pakistan',
    description:
      'Send an enquiry about studying in Germany any time. Based in Lahore, Pakistan with editable placeholder contact channels ready before launch.',
    hash: '#/contact',
  },
  {
    id: 'book',
    label: 'Book a Consultation',
    title: 'Request a Germany Study Consultation | YOUTH RESET',
    description:
      'Submit a simple consultation request for German university admission or Germany student visa process guidance (study only).',
    hash: '#/book',
  },
  {
    id: 'privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy (Draft) | YOUTH RESET',
    description:
      'Draft privacy policy template prepared for review and finalization by YOUTH RESET before launch.',
    hash: '#/privacy',
  },
  {
    id: 'terms',
    label: 'Terms and Conditions',
    title: 'Terms and Conditions (Draft) | YOUTH RESET',
    description:
      'Draft terms and conditions template prepared for review and finalization by YOUTH RESET before launch.',
    hash: '#/terms',
  },
];

export const HEADER_NAV_ROUTES: Array<{ id: RouteMeta['id']; label: string }> = [
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'resources', label: 'Resources' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICES: ServiceDetail[] = [
  {
    id: 'admissions',
    indexLabel: '01',
    title: 'Germany University Admission Guidance',
    shortTitle: 'German university admissions',
    summary:
      'Structured, study-only support to help students and families explore German degree programs, compare English- or German-taught options, and prepare complete applications.',
    audienceNote:
      'Covers bachelor’s, master’s, and Studienkolleg / foundation planning—no work or non-study pathways.',
    supportItems: [
      'Clarifying study goals and exploring published German degree programs using official sources like DAAD.',
      'Understanding whether a program uses direct university portals or uni-assist checklists.',
      'Breaking down published entry criteria, language expectations, and semester intake planning.',
      'Reviewing general application readiness so students feel organized before submitting directly.',
    ],
    prepareItems: [
      'Whether you are exploring a bachelor’s, master’s, or Studienkolleg / foundation pathway.',
      'Your preferred subject area and whether you are looking at English- or German-taught courses.',
      'Your current academic stage and rough target semester (winter or summer intake).',
      'Please avoid sending sensitive identity documents through the initial website form.',
    ],
    nextStepNote:
      'Start with a short consultation request outlining your Germany study goals so we can map appropriate next steps.',
    pricingLabel: SITE_CONFIG.pricingNote,
    ctaLabel: 'Request admission guidance',
    enquiryValue: 'Germany university admission guidance',
  },
  {
    id: 'visa',
    indexLabel: '02',
    title: 'Germany Student Visa Process Guidance',
    shortTitle: 'Germany study visa support',
    summary:
      'Calm, step-by-step guidance strictly for the Germany national student visa process—helping you organize official checklist steps without legal claims or outcome promises.',
    audienceNote:
      'Study visas only—not work visas, job-seeker visas, visit/tourist visas, or permanent residency.',
    supportItems: [
      'Helping you map out the stages of a Germany student visa application from official embassy/consulate checklists.',
      'Organizing personal planning notes to research requirements such as proof of funds (blocked account / Sperrkonto) and health insurance directly on official portals.',
      'Structuring preparation habits around admission records, language notes, and appointment readiness.',
      'Clarifying when a question requires official German consular guidance or qualified legal advice.',
    ],
    prepareItems: [
      'Confirmation that you are preparing specifically for a Germany study visa pathway.',
      'Your current stage (shortlisting programs, awaiting admission update, or ready to review official visa checklists).',
      'Any specific study-visa process questions you would like explained in plain language.',
      'Do not upload passport scans, blocked account statements, CNIC, or private ID numbers on this website.',
    ],
    nextStepNote:
      'Share a brief overview of your study stage through the consultation request form. Always verify current euro amounts, fees, and rules directly on official German authorities.',
    pricingLabel: SITE_CONFIG.pricingNote,
    ctaLabel: 'Request study visa guidance',
    enquiryValue: 'Germany student visa process guidance',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Share your starting point',
    description:
      'Tell us whether you are exploring German degree options, preparing university applications, or reviewing the Germany student visa checklist.',
    outcomeNote: 'No sensitive documents needed at this stage.',
  },
  {
    number: '02',
    title: 'Clarify the steps ahead',
    description:
      'We break the Germany study process down into plain language so you and your family understand what comes first and what still needs checking officially.',
    outcomeNote: 'Built around official German sources, not guesswork.',
  },
  {
    number: '03',
    title: 'Organize your preparation',
    description:
      'Work through a clear sequence of tasks, winter/summer intake timelines, and checklists tailored to the study questions you bring.',
    outcomeNote: 'Focused on practical readiness at your own pace.',
  },
  {
    number: '04',
    title: 'Move forward with official channels',
    description:
      'You remain in control of every submission. German universities and official government authorities review applications and make all final decisions.',
    outcomeNote: 'Independent decisions by official institutions.',
  },
];

export const PRINCIPLES = [
  {
    title: 'Supportive guidance',
    description:
      'Education decisions affect the whole family. We aim to keep conversations calm, patient, and respectful of every student’s questions.',
  },
  {
    title: 'Clear communication',
    description:
      'Application and visa terminology can feel overwhelming. We focus on straightforward explanations and honest boundaries about what is and is not guaranteed.',
  },
  {
    title: 'Respect for student choice',
    description:
      'Students and families decide which universities to pursue and how to proceed. Our role is to help make the options and steps easier to understand.',
  },
];

export const TEAM_PLACEHOLDERS: TeamPlaceholder[] = [
  {
    id: 'team-slot-1',
    roleSlot: '[ADD VERIFIED FOUNDER OR LEAD ADVISOR NAME & ROLE]',
    description:
      'Replace with a verified team profile, relevant experience summary, and approved photo once ready for publication.',
  },
  {
    id: 'team-slot-2',
    roleSlot: '[ADD VERIFIED ADMISSIONS GUIDANCE TEAM MEMBER]',
    description:
      'Keep this slot for a genuine team bio describing how they support students exploring options and preparing applications.',
  },
  {
    id: 'team-slot-3',
    roleSlot: '[ADD VERIFIED SUPPORT / OPERATIONS CONTACT]',
    description:
      'Optional third slot for a real team member managing enquiries, scheduling, or family communication.',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'organize-germany-application-timeline',
    category: 'Student Planning',
    title: 'How to organize your Germany university timeline without feeling rushed',
    summary:
      'A calm, practical way to track winter and summer intake dates, check official German university portals, and keep family discussions focused before applying.',
    readingTime: '4 min read',
    featured: true,
    image: SITE_CONFIG.assets.plannerGuideImageUrl,
    imageAlt: SITE_CONFIG.assets.plannerGuideImageAlt,
    keyPoints: [
      'Start with one central checklist copied straight from DAAD and each German university’s official .de website.',
      'Mark clearly whether each shortlisted program uses a direct university portal or uni-assist.',
      'Keep planning notes separate from sensitive original documents until you submit through official channels.',
    ],
    paragraphs: [
      'Planning a degree in Germany can quickly feel crowded when tips arrive from group chats, videos, and different websites at the same time. A simple timeline reduces overwhelm long before portals open.',
      'Start by shortlisting programs directly inside the DAAD database (daad.de) and opening each university’s official program page. Record the exact date you checked every requirement, because deadlines and criteria can change from one semester to the next.',
      'Work backward from the earliest published deadline and set small weekly goals—such as verifying school or degree recognition on anabin, confirming language test expectations, and checking whether uni-assist applies.',
      'If family members are helping you weigh options, keep a single shared summary comparing program structure, city, language of instruction, and official instructions so everyone reviews the same verified facts together.',
    ],
  },
  {
    id: 'direct-portal-vs-uni-assist',
    category: 'Admissions',
    title: 'Direct university portals vs uni-assist: what to check first',
    summary:
      'Many German universities evaluate international applications through uni-assist, while others run their own portals. Here is how to verify the right route early.',
    readingTime: '3 min read',
    keyPoints: [
      'Never assume every German university uses the same application portal.',
      'Check published submission deadlines and document formats for each portal separately.',
      'Verify official portal fees and evaluation instructions directly on uni-assist.de or the university site.',
    ],
    paragraphs: [
      'One of the most common early surprises for applicants to Germany is discovering that application routes differ by university—and sometimes even by degree program at the same university.',
      'Before preparing uploads, open the official “How to apply” page for every course on your shortlist. Confirm whether applications go directly to the university portal, through uni-assist, or through a two-step combination of both.',
      'Write down the official checklist, required file formats, and published deadlines side by side. Keeping these organized early avoids last-minute confusion before the intake window closes.',
    ],
  },
  {
    id: 'germany-student-visa-official-checklists',
    category: 'Visa Preparation',
    title: 'Why checking pakistan.diplo.de first matters for Germany study visas',
    summary:
      'National student visa rules, blocked account guidance, and appointment steps can change without notice. Build a habit of verifying directly at official German mission portals.',
    readingTime: '4 min read',
    keyPoints: [
      'Always treat the German Embassy/Consulates in Pakistan (pakistan.diplo.de) as your primary checklist source.',
      'Avoid relying on outdated screenshots, old PDFs, or informal social-media fee claims.',
      'Remember that education consultancies offer practical planning support—not legal advice or visa guarantees.',
    ],
    paragraphs: [
      'Unlike general study advice, Germany national student visa requirements are governed by official German authorities and may be updated over time. The safest preparation habit is downloading the latest study-visa checklist straight from pakistan.diplo.de and reviewing updates from the Federal Foreign Office (Auswärtiges Amt).',
      'Review each required item in order—including admission documentation, proof-of-funds research (blocked account / Sperrkonto), and health insurance instructions—without trusting unverified euro figures from third-party posts.',
      'Always keep expectations realistic: final decisions and processing timelines rest solely with official German consular authorities, never with a consultancy.',
    ],
  },
  {
    id: 'supporting-a-student-as-a-family',
    category: 'Family Guide',
    title: 'How families in Pakistan can plan Germany studies calmly together',
    summary:
      'Simple ways parents and relatives can stay informed, compare official requirements side by side, and support a student without unnecessary pressure.',
    readingTime: '3 min read',
    keyPoints: [
      'Agree on a short weekly planning check-in instead of daily status reminders.',
      'Review official German portals together so every decision is based on primary sources.',
      'Clarify early that study-only pathways exclude non-study visa promises or guarantees.',
    ],
    paragraphs: [
      'When a student prepares for university in Germany, parents naturally want every detail double-checked right away. Setting up one calm weekly conversation to review completed tasks and open questions keeps everyone informed without stress.',
      'Sit down together around official sources—reading program outlines on DAAD, understanding whether bachelor’s, master’s, or Studienkolleg applies, and noting which questions need confirmation from the university or embassy.',
      'Honest expectations help most: focus on steady preparation, realistic budgets checked against official German requirements, and clear backup plans before committing to non-refundable arrangements.',
    ],
  },
  {
    id: 'english-vs-german-taught-programs',
    category: 'Admissions',
    title: 'Choosing between English-taught and German-taught degrees',
    summary:
      'Compare how course availability, language evidence, and daily preparation differ across English- and German-taught study tracks in Germany.',
    readingTime: '3 min read',
    keyPoints: [
      'German-taught degrees offer the widest subject selection across both bachelor’s and master’s levels.',
      'English-taught programs exist across selected bachelor’s and many master’s fields—check exact entry rules.',
      'Confirm accepted language certificates directly on each program’s official page before booking any test.',
    ],
    paragraphs: [
      'One of the first strategic decisions when planning studies in Germany is choosing your language of instruction. This choice shapes both your university shortlist and the months you need for language preparation.',
      'Use the language filter inside DAAD (daad.de) to see realistic options for your exact subject area. Note whether a course is taught 100% in English, 100% in German, or a bilingual mix requiring evidence in both.',
      'Even if you apply to an English-taught degree, confirming accepted certificate types directly with the university—and considering gradual German language learning for everyday life—helps you prepare thoughtfully.',
    ],
  },
  {
    id: 'official-portals-guide-germany',
    category: 'Visa Preparation',
    title: 'Four official German websites every student should bookmark early',
    summary:
      'A quick orientation to DAAD, uni-assist, anabin, and pakistan.diplo.de—and what specific questions each official portal helps answer.',
    readingTime: '3 min read',
    keyPoints: [
      'Use DAAD (daad.de) to discover degree programs and verify basic course details.',
      'Use anabin (anabin.kmk.org) and university pages to understand qualification recognition.',
      'Use uni-assist (uni-assist.de) for partner portals and pakistan.diplo.de for study visa checklists.',
    ],
    paragraphs: [
      'When researching studying in Germany, knowing which official website answers which question saves hours of reading conflicting advice.',
      'Start with DAAD to shortlist degree programs, then jump directly to each university’s own website for final entry rules and deadlines. For academic recognition orientation—especially if checking direct bachelor’s access versus Studienkolleg—consult anabin alongside university admission offices.',
      'Once you know which universities use uni-assist, follow uni-assist.de for application channel instructions. When ready to study visa requirements, rely strictly on pakistan.diplo.de and the Federal Foreign Office.',
    ],
  },
  {
    id: 'common-document-organization-mistakes',
    category: 'Student Planning',
    title: 'Keeping Germany application documents organized and private',
    summary:
      'Simple file-naming, consistency, and privacy habits to prevent last-minute upload mistakes across university portals and checklists.',
    readingTime: '3 min read',
    keyPoints: [
      'Check official file format, translation, and size instructions before scanning documents.',
      'Confirm names and dates match your official passport and academic records consistently.',
      'Never upload passport scans, CNIC, or blocked account records to public enquiry forms.',
    ],
    paragraphs: [
      'Small administrative slips—such as uploading an outdated CV draft or inconsistent spelling between transcripts and forms—are easy to avoid with a clean naming convention.',
      'Use clear filenames showing the document type and version date, and track in a separate checklist which finalized version belongs to which university portal or uni-assist application.',
      'Equally important is protecting your privacy: keep sensitive identity and financial documents offline and only submit them directly through official, verified university or consular channels when required.',
    ],
  },
];

export const ARTICLE_CATEGORIES: Array<'All' | ArticleItem['category']> = [
  'All',
  'Admissions',
  'Visa Preparation',
  'Student Planning',
  'Family Guide',
];

export const FAQS: FaqItem[] = [
  {
    id: 'only-germany-study',
    category: 'Guidance Scope',
    question: 'Do you handle only study visas and university admissions for Germany?',
    answer:
      'Yes. YOUTH RESET focuses exclusively on Germany study pathways—German university admission guidance and Germany student visa process guidance. We do not handle work visas, job-seeker visas, visit/tourist visas, family reunion, or permanent residency applications.',
  },
  {
    id: 'what-does-youth-reset-do',
    category: 'Guidance Scope',
    question: 'What kind of help does YOUTH RESET provide for studying in Germany?',
    answer:
      'We help students and families understand German study options (bachelor’s, master’s, and Studienkolleg / foundation orientation), organize official university or uni-assist application steps, and prepare clearly for the official student visa checklist.',
  },
  {
    id: 'do-you-guarantee-outcomes',
    category: 'Guidance Scope',
    question: 'Do you guarantee German university admission, scholarships, or visa approval?',
    answer:
      'No. We do not guarantee admission, scholarships, appointment dates, or study visa approval. Every decision is made independently by the relevant German university or official German government/consular authority.',
  },
  {
    id: 'is-this-legal-advice',
    category: 'Guidance Scope',
    question: 'Do you provide legal representation for German visa matters?',
    answer:
      'No. YOUTH RESET offers practical study guidance and organizational support—not legal representation or immigration law advice. For formal legal advice or complex cases, please consult a qualified legal professional or official authority.',
  },
  {
    id: 'blocked-account-figures',
    category: 'Preparation',
    question: 'Do you publish exact blocked account amounts, visa fees, or wait times?',
    answer:
      'No. Requirements such as blocked account (Sperrkonto) amounts, visa fees, language rules, and embassy appointment procedures can change over time. Always verify the latest figures directly on official German government portals (such as Auswärtiges Amt and pakistan.diplo.de) and official university websites.',
  },
  {
    id: 'what-is-uni-assist-studienkolleg',
    category: 'Preparation',
    question: 'What are DAAD, uni-assist, and Studienkolleg in general terms?',
    answer:
      'DAAD (daad.de) is Germany’s official academic exchange database where students search programs. uni-assist (uni-assist.de) is an application evaluation portal used by many—but not all—German universities. Studienkolleg is a preparatory pathway that some international school graduates may be required to complete before starting a bachelor’s degree in Germany; always check your eligibility on official university and anabin resources.',
  },
  {
    id: 'how-do-we-start',
    category: 'Getting Started',
    question: 'How do I get started if I am not sure whether to choose an English- or German-taught program?',
    answer:
      'Send a brief enquiry or consultation request sharing your current education stage and subject interests. You do not need finalized plans or documents to ask for initial clarity.',
  },
  {
    id: 'what-about-pricing',
    category: 'Getting Started',
    question: 'How much do your guidance services cost?',
    answer:
      'Contact us for details. Pricing and the exact scope of support are confirmed directly before you commit to anything, so there are no surprises.',
  },
  {
    id: 'can-parents-join',
    category: 'Getting Started',
    question: 'Can parents or family members be part of the enquiry?',
    answer:
      'Yes. We welcome students and family members together, since planning higher education in Germany often involves shared questions and family discussions.',
  },
  {
    id: 'availability-24-7',
    category: 'Availability',
    question: 'What does 24/7 availability mean?',
    answer:
      'You are welcome to reach out or submit an enquiry 24 hours a day, seven days a week. Availability reflects when enquiries are open, not a promise of an instant reply—response times may vary.',
  },
  {
    id: 'location-lahore',
    category: 'Availability',
    question: 'Where is YOUTH RESET located?',
    answer:
      'YOUTH RESET is based in Lahore, Pakistan. A street address has not been supplied yet and will be added once verified.',
  },
];

export const STORY_PLACEHOLDERS: StoryPlaceholder[] = [
  {
    id: 'story-slot-1',
    slotLabel: 'Reserved testimonial slot 01',
    promptTitle: '[ADD VERIFIED STUDENT OR FAMILY TESTIMONIAL]',
    promptNote:
      'Use this space only for a genuine, approved reflection about the clarity and support received during admissions or visa preparation.',
    fieldsToAdd: [
      'Student or parent name (or approved initials)',
      'Service received (admission guidance or visa guidance)',
      'Date or year shared & confirmation of permission',
    ],
  },
  {
    id: 'story-slot-2',
    slotLabel: 'Reserved testimonial slot 02',
    promptTitle: '[ADD VERIFIED STUDENT OR FAMILY TESTIMONIAL]',
    promptNote:
      'Keep quotes factual and specific to the guidance experience. Do not imply guaranteed admission or visa outcomes.',
    fieldsToAdd: [
      'Approved quote text in the contributor’s own words',
      'Optional context (e.g., family enquiry)',
      'Source platform if imported from a public review profile',
    ],
  },
  {
    id: 'story-slot-3',
    slotLabel: 'Reserved testimonial slot 03',
    promptTitle: '[ADD VERIFIED STUDENT OR FAMILY TESTIMONIAL]',
    promptNote:
      'Ready to pair with a verified rating and source link once genuine review data is provided.',
    fieldsToAdd: [
      'Verified rating source URL (if displaying star ratings)',
      'Total verified review count at time of update',
      'Contributor consent on file',
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'overview',
    title: '1. Overview and Draft Status',
    paragraphs: [
      'This Privacy Policy outline is provided as a structured placeholder for YOUTH RESET. It is not finalized legal advice and must be reviewed, edited, and approved by the business owner and a qualified legal advisor before publication.',
      'Before launch, confirm the legal entity name, governing jurisdiction, actual data handling workflows, and verified contact email address.',
    ],
    reviewNote: 'Required before launch: [ADD LEGAL ENTITY NAME & JURISDICTION]',
  },
  {
    id: 'information-collected',
    title: '2. Information Collected Through Forms & Auto-Saved Local Drafts',
    paragraphs: [
      'Contact and consultation booking forms on this website ask only for basic enquiry details such as a name, email address, optional phone/city, general Germany study goals (pathway, language, intake, preferred format/date/time), and a short message. Forms are intentionally not designed to collect passport numbers, CNIC/ID scans, or financial records.',
      'For convenience, anything you type into the Contact form, Book a Consultation setup, or Preparation Checklist is automatically saved and updated strictly inside your own browser storage (localStorage) on your device—so your progress stays there even if you refresh the page, and you can edit or clear it anytime with one click. Nothing is stored in a website database.',
      'Before preparing an enquiry or booking request, visitors tick an explicit privacy and scope acknowledgement checkbox confirming no sensitive identity or financial documents are included. Questions typed into the optional Ask AI helper are sent to the server to generate a reply; conversations are not configured to be stored permanently.',
      '[CONFIRM AND UPDATE THIS SECTION IF YOU CONNECT A LIVE DATABASE, CRM, OR ANALYTICS PROVIDER.]',
    ],
  },
  {
    id: 'how-information-is-used',
    title: '3. How Information May Be Used',
    paragraphs: [
      '[CONFIRM AND DOCUMENT HOW YOUTH RESET RESPONDS TO ENQUIRIES, SCHEDULES CONSULTATIONS, AND COMMUNICATES WITH STUDENTS OR FAMILIES.]',
      'Include clear information about third-party email, messaging, AI processing, scheduling, or hosting providers that may process submitted questions or messages.',
    ],
  },
  {
    id: 'retention-and-security',
    title: '4. Data Retention and Security',
    paragraphs: [
      '[SPECIFY ACTUAL RETENTION PERIODS, ACCESS CONTROLS, AND DELETION PROCEDURES BEFORE LAUNCH.]',
      'Do not state specific technical standards or certifications unless they have been verified and implemented.',
    ],
  },
  {
    id: 'your-choices',
    title: '5. Your Rights and Requests',
    paragraphs: [
      '[ADD VERIFIED PROCESS FOR ACCESSING, CORRECTING, OR DELETING PERSONAL INFORMATION IN ACCORDANCE WITH APPLICABLE LAW.]',
      SITE_CONFIG.contact.isPlaceholderEmail
        ? `Privacy contact email (demo placeholder — replace before launch): ${SITE_CONFIG.contact.email}`
        : `Privacy contact email: ${SITE_CONFIG.contact.email}`,
    ],
  },
  {
    id: 'updates',
    title: '6. Changes to This Policy',
    paragraphs: [
      'Once finalized, list the effective date and explain how future updates to the Privacy Policy will be communicated to visitors.',
      'Effective date: [ADD VERIFIED EFFECTIVE DATE]',
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'draft-status',
    title: '1. About These Terms (Draft Outline)',
    paragraphs: [
      'These Terms and Conditions are a structured draft prepared for YOUTH RESET. They require review and approval by the business owner and qualified legal counsel before the website is launched.',
      'Replace all bracketed placeholders with confirmed legal entity details, governing law, and service terms.',
    ],
    reviewNote: 'Required before launch: [ADD LEGAL ENTITY NAME & GOVERNING LAW]',
  },
  {
    id: 'scope-of-guidance',
    title: '2. Scope of Services and No Guarantees',
    paragraphs: [
      'YOUTH RESET provides guidance and practical support exclusively for Germany university admission planning and navigating the Germany student visa process (study pathways only). We do not handle work, job-seeker, visit/tourist, family reunion, or permanent residency visas, and nothing on this website constitutes legal advice or legal representation.',
      'YOUTH RESET does not guarantee university admission, scholarships, funding, appointment dates, processing times, or visa approval. All decisions rest solely with the relevant German universities and official government or consular authorities.',
    ],
  },
  {
    id: 'official-sources',
    title: '3. Accuracy of Information and Official Sources',
    paragraphs: [
      'General articles, FAQs, checklists, and optional AI-assisted answers on this site are intended for planning orientation only. Admission requirements, tuition or semester fees, blocked account rules, deadlines, and visa regulations change over time and must always be verified directly on official German university websites and government portals.',
    ],
  },
  {
    id: 'enquiries-and-availability',
    title: '4. Enquiries, Availability, and Fees',
    paragraphs: [
      'Submitting a contact form or consultation request does not create a client agreement or confirm an appointment. Any service scope and fee terms should be agreed upon separately before engagement (“Contact us for details”).',
      'Enquiries are accepted 24 hours a day, seven days a week. Availability does not constitute a guarantee of an instant response.',
    ],
  },
  {
    id: 'user-responsibilities',
    title: '5. Acceptable Use and Sensitive Documents',
    paragraphs: [
      'Visitors should provide accurate general contact details when submitting enquiries and must avoid submitting sensitive identity, passport, CNIC, or financial documents through public website forms or the AI question helper.',
      '[ADD VERIFIED ACCEPTABLE USE, CANCELLATION, AND REFUND POLICIES IF APPLICABLE.]',
    ],
  },
  {
    id: 'contact',
    title: '6. Contact Information',
    paragraphs: [
      `City: ${SITE_CONFIG.location.city} (${SITE_CONFIG.location.streetAddress})`,
      SITE_CONFIG.contact.isPlaceholderEmail
        ? `Email (demo placeholder — replace before launch): ${SITE_CONFIG.contact.email}`
        : `Email: ${SITE_CONFIG.contact.email}`,
      `Phone: ${SITE_CONFIG.contact.phone}`,
      'Effective date: [ADD VERIFIED EFFECTIVE DATE]',
    ],
  },
];

export const STUDY_STAGES: StudyStage[] = [
  {
    id: 'undergraduate',
    index: '01',
    title: 'Bachelor’s & Studienkolleg',
    summary:
      'For school graduates exploring bachelor’s degrees in Germany or checking whether a preparatory Studienkolleg pathway applies to their qualification.',
    focusQuestions: [
      'Does my school qualification lead directly to a German bachelor’s or Studienkolleg?',
      'Am I comparing German-taught or English-taught degree options?',
      'Which application channel is listed—direct portal or uni-assist?',
    ],
    enquiryValue: 'Germany university admission guidance',
  },
  {
    id: 'postgraduate',
    index: '02',
    title: 'Master’s applicants',
    summary:
      'For graduates exploring master’s degrees in Germany who want structured help organizing subject-fit checks, official application steps, and study visa planning.',
    focusQuestions: [
      'Does my previous degree match the published prerequisites on DAAD and university pages?',
      'What written materials or language evidence are officially requested?',
      'How should I plan winter or summer intake timelines before checking visa steps?',
    ],
    enquiryValue: 'Both German admissions & student visa',
  },
  {
    id: 'exploring',
    index: '03',
    title: 'Just starting out',
    summary:
      'For students and parents in Lahore who are newly exploring studying in Germany and want honest, plain-language clarity before committing to any path.',
    focusQuestions: [
      'Where do we check reliable official German university information first?',
      'How are admission applications separated from the national student visa process?',
      'Which non-study visa types fall outside YOUTH RESET’s scope?',
    ],
    enquiryValue: 'Germany university admission guidance',
  },
];

export const SCOPE_COMPARISON: ScopeComparison = {
  included: [
    'Germany university admission guidance for study pathways only (bachelor’s, master’s, Studienkolleg orientation).',
    'Structured help reading official sources such as DAAD, uni-assist, and university portals.',
    'Step-by-step planning for the Germany national student visa checklist (study only).',
    'Family-friendly guidance explaining each step in plain language.',
    '24/7 availability to submit enquiries (with response times noted as variable).',
  ],
  notIncluded: [
    'No work visas, job-seeker visas, visit/tourist visas, family reunion, or PR applications.',
    'No guarantee of German university admission, scholarships, appointment dates, or visa approval.',
    'No legal representation or formal immigration law advice.',
    'No invented blocked account euro amounts, visa fees, or embassy processing promises.',
    'No collection of passport scans, CNIC/IDs, or financial statements via website forms.',
  ],
};

export const PREPARATION_CHECKLISTS: PreparationChecklistGroup[] = [
  {
    id: 'admissions',
    label: 'German admission prep',
    title: 'Before applying to a German university',
    description:
      'General study-only organizational prompts. Always confirm exact prerequisites, portals, and deadlines directly on each German university’s official website and DAAD.',
    items: [
      {
        id: 'adm-1',
        label: 'Decide your study level (bachelor’s, master’s, or Studienkolleg check)',
        hint: 'Verify school/degree recognition guidance via official anabin and university pages.',
      },
      {
        id: 'adm-2',
        label: 'Shortlist programs on DAAD (daad.de) and official university sites',
        hint: 'Note whether each program is taught in English, German, or both.',
      },
      {
        id: 'adm-3',
        label: 'Confirm application route: direct university portal or uni-assist',
        hint: 'Record the date you checked each page and any separate application window.',
      },
      {
        id: 'adm-4',
        label: 'Check published language and entrance requirements',
        hint: 'Confirm accepted test types directly with each university rather than assuming.',
      },
      {
        id: 'adm-5',
        label: 'Prepare academic records and personal writing drafts cleanly',
        hint: 'Ensure names and dates match official identification consistently.',
      },
      {
        id: 'adm-6',
        label: 'Review your shortlist and target intake (winter/summer) with family',
        hint: 'Align on priorities and open questions before submitting applications.',
      },
    ],
  },
  {
    id: 'visa',
    label: 'Germany study visa prep',
    title: 'Before starting a Germany student visa application (study only)',
    description:
      'National student visa rules, blocked account amounts, and appointment processes can change. Always verify directly on the German Embassy/Consulates in Pakistan (pakistan.diplo.de) and Federal Foreign Office.',
    items: [
      {
        id: 'visa-1',
        label: 'Confirm you are following the official student visa checklist (study only)',
        hint: 'Double-check you are reading the study route—not work or visit visa instructions.',
      },
      {
        id: 'visa-2',
        label: 'Download the latest checklist directly from pakistan.diplo.de',
        hint: 'Never rely on outdated screenshots, old PDFs, or informal forum posts.',
      },
      {
        id: 'visa-3',
        label: 'Check current proof-of-funds (blocked account / Sperrkonto) guidance officially',
        hint: 'Confirm the exact current amount and accepted providers on official German portals.',
      },
      {
        id: 'visa-4',
        label: 'Check health insurance and admission-letter instructions',
        hint: 'Verify which exact letters and coverage documents are required at submission.',
      },
      {
        id: 'visa-5',
        label: 'Keep passport, CNIC, and bank records strictly offline/secure',
        hint: 'Do not upload or send sensitive documents through public contact forms.',
      },
      {
        id: 'visa-6',
        label: 'Consult qualified legal advice for complex immigration questions',
        hint: 'YOUTH RESET provides study guidance only, not legal representation.',
      },
    ],
  },
];

export const DESTINATIONS_OVERVIEW: DestinationOption[] = [
  {
    id: 'bachelors',
    name: 'Bachelor’s Degrees in Germany',
    regionLabel: 'Study pathway · Undergraduate',
    overview:
      'Explore undergraduate degrees across German universities and universities of applied sciences. Check whether your school certificate gives direct access or requires Studienkolleg.',
    officialDomainTip: 'Verify entry rules on DAAD (daad.de), anabin, and each university’s .de page.',
  },
  {
    id: 'masters',
    name: 'Master’s Degrees in Germany',
    regionLabel: 'Study pathway · Postgraduate',
    overview:
      'Compare consecutive and specialized master’s programs using published credit, subject-match, and language criteria directly from official German university handbooks.',
    officialDomainTip: 'Confirm exact requirements on each university portal and uni-assist.de.',
  },
  {
    id: 'studienkolleg',
    name: 'Studienkolleg & Foundation',
    regionLabel: 'Study pathway · Preparatory',
    overview:
      'A preparatory academic route for international students whose prior school qualification requires an assessment or foundation year before bachelor’s study in Germany.',
    officialDomainTip: 'Check official Studienkolleg listings and recognition guidance on anabin.',
  },
  {
    id: 'english-taught',
    name: 'English-Taught Programs',
    regionLabel: 'Language option · Study only',
    overview:
      'Available across selected bachelor’s and many master’s fields. Always review exact English proficiency test criteria and whether any basic German is still recommended.',
    officialDomainTip: 'Filter by language of instruction directly inside the DAAD database.',
  },
  {
    id: 'german-taught',
    name: 'German-Taught Programs',
    regionLabel: 'Language option · Study only',
    overview:
      'The widest selection of undergraduate and postgraduate subjects in Germany is taught in German. Review accepted German language certificates listed by each institution.',
    officialDomainTip: 'Confirm accepted language certificate levels on the official program page.',
  },
  {
    id: 'public-private',
    name: 'Public & Applied Universities',
    regionLabel: 'Institution types · Research & practical',
    overview:
      'Understand the general difference between research-focused universities (Universität) and practice-oriented universities of applied sciences (Hochschule / FH) before shortlisting.',
    officialDomainTip: 'Always verify semester contributions, tuition, and accreditation officially.',
  },
];

export const STUDY_FIELDS: StudyField[] = [
  {
    id: 'engineering',
    title: 'Engineering & Automotive',
    examples: 'Mechanical, electrical, civil, industrial, and mechatronics degrees.',
  },
  {
    id: 'computing',
    title: 'Computer Science & Data',
    examples: 'Software engineering, AI foundations, informatics, and cybersecurity.',
  },
  {
    id: 'business',
    title: 'Business & Management',
    examples: 'Economics, finance, logistics, international management, and analytics.',
  },
  {
    id: 'sciences',
    title: 'Natural & Life Sciences',
    examples: 'Physics, chemistry, biotechnology, environmental, and health sciences.',
  },
  {
    id: 'humanities',
    title: 'Architecture, Design & Humanities',
    examples: 'Architecture, media, social sciences, and preparatory foundation tracks.',
  },
];

export const PLANNING_TIMELINE: TimelinePhase[] = [
  {
    phase: 'Phase 01',
    windowLabel: '9–12 months before intake',
    title: 'Choose study pathway & check eligibility',
    summary:
      'Start by checking whether you are aiming for Germany’s winter or summer semester and confirming how your academic background aligns officially.',
    tasks: [
      'Explore bachelor’s, master’s, or Studienkolleg options on DAAD (daad.de).',
      'Check published academic recognition info on official anabin resources.',
      'Discuss English- vs German-taught planning together with your family.',
    ],
  },
  {
    phase: 'Phase 02',
    windowLabel: '6–9 months before intake',
    title: 'Language prep & portal checklist',
    summary:
      'Organize official entry checklists for each shortlisted university—noting which require uni-assist versus direct online portals.',
    tasks: [
      'Verify accepted language tests and plan test timelines early.',
      'Separate uni-assist programs from direct university portal applications.',
      'Draft motivation letters or academic CVs calmly with room to revise.',
    ],
  },
  {
    phase: 'Phase 03',
    windowLabel: '3–6 months before intake',
    title: 'Submit university applications',
    summary:
      'Review every document against official German university formatting instructions before submitting through official portals.',
    tasks: [
      'Double-check name spelling and dates against passport/school records.',
      'Track portal receipts and any follow-up requests from universities.',
      'Wait for official admission decisions before non-refundable bookings.',
    ],
  },
  {
    phase: 'Phase 04',
    windowLabel: '1–3 months before intake',
    title: 'Germany student visa checklist',
    summary:
      'Once your admission status is clear, verify every current national student visa requirement directly on official German mission portals.',
    tasks: [
      'Read the latest student visa checklist on pakistan.diplo.de.',
      'Verify current blocked account (Sperrkonto) and health insurance rules officially.',
      'Prepare calmly for appointments—never assume instant processing times.',
    ],
  },
];

export const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  {
    id: 'academic-records',
    stage: 'Admissions',
    title: 'Academic transcripts & certificates',
    summary:
      'German universities review prior schooling and degree records to confirm eligibility and subject prerequisites.',
    examples: [
      'School/college certificates, mark sheets, or university transcripts',
      'Module/course descriptions if requested for master’s credit review',
      'Official notarization/attestation requirements specified by each university',
    ],
  },
  {
    id: 'language-tests',
    stage: 'Admissions',
    title: 'Language proficiency records',
    summary:
      'Required language evidence depends on whether your shortlisted German program is taught in English, German, or both.',
    examples: [
      'Official English test notes (when required by English-taught courses)',
      'Official German certificate levels (when required by German-taught courses)',
      'Check exact exemption policies directly on each university website',
    ],
  },
  {
    id: 'written-materials',
    stage: 'Admissions',
    title: 'Motivation & academic profile',
    summary:
      'Many German universities ask for clear, concise written documents explaining why you chose that exact degree program.',
    examples: [
      'Motivation letter tailored to each specific degree curriculum',
      'Clean academic CV listing education chronologically',
      'Recommendation contacts only when explicitly requested',
    ],
  },
  {
    id: 'funds-insurance',
    stage: 'Visa Planning',
    title: 'Financial & insurance checklist research',
    summary:
      'German student visa rules generally include proof of funds and health insurance. Verify exact current euro figures and approved providers officially.',
    examples: [
      'Research blocked account (Sperrkonto) rules on Auswärtiges Amt / diplo.de',
      'Verify accepted student health insurance options officially',
      'Keep private banking records offline until official submission',
    ],
  },
  {
    id: 'visa-checklist',
    stage: 'Visa Planning',
    title: 'Official embassy / consulate checklist',
    summary:
      'Submission requirements and appointment systems are set solely by official German authorities and may change without notice.',
    examples: [
      'Latest study visa checklist downloaded from pakistan.diplo.de',
      'Official university admission or conditional letter (as listed)',
      'Check appointment portal instructions directly—never use unofficial shortcuts',
    ],
  },
];

export const PARENT_PILLARS: ParentPillar[] = [
  {
    title: 'Strictly study pathways in Germany',
    description:
      'We focus only on university admissions and student visa preparation for Germany—never work, tourist, or non-study promises.',
  },
  {
    title: 'Honest boundaries from day one',
    description:
      'We never promise guaranteed German admission, scholarships, appointment dates, or visas. Fees and exact scope are confirmed directly.',
  },
  {
    title: 'Families are welcome in enquiries',
    description:
      'Parents and guardians in Lahore (and beyond) are welcome to join initial planning conversations alongside the student.',
  },
  {
    title: 'Verify everything on official portals',
    description:
      'We encourage families to double-check current requirements together on DAAD, uni-assist, official university sites, and pakistan.diplo.de.',
  },
];

export const READINESS_QUESTIONS: ReadinessQuestion[] = [
  {
    id: 'rq-level',
    prompt: 'Do you know whether you are exploring a bachelor’s, master’s, or Studienkolleg pathway in Germany?',
    helpText: 'It is completely fine if you are still checking eligibility.',
    category: 'admissions',
  },
  {
    id: 'rq-shortlist',
    prompt: 'Have you explored programs directly on DAAD (daad.de) or official German university websites?',
    helpText: 'Checking official pages first keeps planning realistic and accurate.',
    category: 'admissions',
  },
  {
    id: 'rq-language',
    prompt: 'Have you decided whether you are aiming for English-taught or German-taught study programs?',
    helpText: 'Language rules depend directly on the chosen program.',
    category: 'admissions',
  },
  {
    id: 'rq-portal',
    prompt: 'Have you checked whether your target universities use uni-assist or direct application portals?',
    helpText: 'Deadlines and steps can differ between the two routes.',
    category: 'admissions',
  },
  {
    id: 'rq-visa',
    prompt: 'Have you read the latest Germany student visa checklist on pakistan.diplo.de?',
    helpText: 'Blocked account amounts and appointment rules can change anytime.',
    category: 'visa',
  },
];

export const OFFICIAL_GERMAN_PORTALS: OfficialPortal[] = [
  {
    id: 'daad',
    name: 'DAAD',
    domain: 'daad.de',
    url: 'https://www.daad.de/en/',
    purpose: 'Official database to search German degree programs and study options.',
  },
  {
    id: 'uni-assist',
    name: 'uni-assist',
    domain: 'uni-assist.de',
    url: 'https://www.uni-assist.de/en/',
    purpose: 'Official evaluation portal used by many German universities for international applicants.',
  },
  {
    id: 'anabin',
    name: 'anabin (KMK)',
    domain: 'anabin.kmk.org',
    url: 'https://anabin.kmk.org/',
    purpose: 'Official database for checking academic degree and school recognition information.',
  },
  {
    id: 'diplo-pk',
    name: 'German Missions in Pakistan',
    domain: 'pakistan.diplo.de',
    url: 'https://pakistan.diplo.de/',
    purpose: 'Official national student visa checklists and appointment guidance for Pakistan.',
  },
  {
    id: 'auswaertiges-amt',
    name: 'Federal Foreign Office',
    domain: 'auswaertiges-amt.de',
    url: 'https://www.auswaertiges-amt.de/en',
    purpose: 'Official German government information on visa regulations and travel guidance.',
  },
];

/**
 * Illustrative showcase preview cards demonstrating the 5-star review layout.
 * Explicitly labeled as DEMO PREVIEW ONLY — replace with genuine, approved student
 * quotes and a verifiable rating source before any real business launch.
 */
export const DEMO_REVIEW_PREVIEWS = [
  {
    id: 'demo-review-1',
    stars: 5,
    authorLabel: 'Sample Student A (demo)',
    context: 'Bachelor’s & Studienkolleg planning',
    quote:
      '“Everything felt calm and structured. Having DAAD, uni-assist, and official checklist steps explained in plain language helped our family prepare without guesswork.”',
    note: 'Illustrative demo copy — replace with a verified quote.',
  },
  {
    id: 'demo-review-2',
    stars: 5,
    authorLabel: 'Sample Parent B (demo)',
    context: 'Family study-visa orientation',
    quote:
      '“We appreciated the honest boundaries from the start—no false promises, just clear reminders to verify requirements directly on pakistan.diplo.de together.”',
    note: 'Illustrative demo copy — replace with a verified quote.',
  },
  {
    id: 'demo-review-3',
    stars: 5,
    authorLabel: 'Sample Student C (demo)',
    context: 'Master’s Germany study pathway',
    quote:
      '“The step-by-step intake timeline and document checklist made it much easier to keep our Germany university research organized well ahead of deadlines.”',
    note: 'Illustrative demo copy — replace with a verified quote.',
  },
] as const;

