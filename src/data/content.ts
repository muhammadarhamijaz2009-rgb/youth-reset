import type {
  ArticleItem,
  FaqItem,
  JourneyStep,
  LegalSection,
  RouteMeta,
  ServiceDetail,
  StoryPlaceholder,
  TeamPlaceholder,
} from '../types';
import { SITE_CONFIG } from './siteConfig';

export const ROUTES: RouteMeta[] = [
  {
    id: 'home',
    label: 'Home',
    title: 'YOUTH RESET — University Admission & Visa Guidance',
    description:
      'Clear guidance and practical support for students and families exploring university options, preparing applications, and navigating the visa process.',
    hash: '#/',
  },
  {
    id: 'about',
    label: 'About YOUTH RESET',
    title: 'About YOUTH RESET — Education Guidance in Lahore, Pakistan',
    description:
      'Learn how YOUTH RESET supports students and families with organized, transparent university admission and visa process guidance.',
    hash: '#/about',
  },
  {
    id: 'services',
    label: 'Services',
    title: 'Services — University Admissions & Visa Guidance | YOUTH RESET',
    description:
      'Explore YOUTH RESET’s two core areas of support: university admission guidance and visa process guidance. Contact us for details.',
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
    title: 'Blog & Resources | YOUTH RESET',
    description:
      'Practical, easy-to-follow planning guides on university admissions, document organization, and preparing for the visa process.',
    hash: '#/resources',
  },
  {
    id: 'faqs',
    label: 'FAQs',
    title: 'Frequently Asked Questions | YOUTH RESET',
    description:
      'Honest answers about how YOUTH RESET works, what to prepare, 24/7 enquiry availability, and how admission and visa decisions are made.',
    hash: '#/faqs',
  },
  {
    id: 'contact',
    label: 'Contact',
    title: 'Contact YOUTH RESET — Lahore, Pakistan',
    description:
      'Send an enquiry to YOUTH RESET any time. Based in Lahore, Pakistan with editable placeholder contact channels ready before launch.',
    hash: '#/contact',
  },
  {
    id: 'book',
    label: 'Book a Consultation',
    title: 'Request a Consultation | YOUTH RESET',
    description:
      'Submit a simple consultation request for university admission or visa process guidance.',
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
    title: 'University Admission Guidance',
    shortTitle: 'University admissions',
    summary:
      'Structured support to help students and families understand their options, organize requirements, and prepare complete university applications.',
    audienceNote:
      'Suitable for students starting from scratch or comparing programs alongside family members.',
    supportItems: [
      'Clarifying study goals, preferred fields, and practical factors to compare.',
      'Breaking down published university entry requirements into clear, manageable checklists.',
      'Helping organize timelines, application steps, and supporting materials in logical order.',
      'Reviewing general application readiness so students feel prepared before submitting directly.',
    ],
    prepareItems: [
      'A short note on the subjects, programs, or study level you are considering.',
      'Your academic background and any rough timeline you have in mind.',
      'Key questions from you or your family about comparing university options.',
      'Please avoid sending sensitive identity documents through the initial website form.',
    ],
    nextStepNote:
      'Start with a short consultation request outlining where you are in your university search so we can discuss appropriate next steps.',
    pricingLabel: SITE_CONFIG.pricingNote,
    ctaLabel: 'Request admission guidance',
    enquiryValue: 'University admission guidance',
  },
  {
    id: 'visa',
    indexLabel: '02',
    title: 'Visa Process Guidance',
    shortTitle: 'Visa process support',
    summary:
      'Calm, step-by-step guidance to help you understand official student visa checklists, stay organized, and prepare clearly for the application journey.',
    audienceNote:
      'Focused on practical process clarity—never legal advice or outcome guarantees.',
    supportItems: [
      'Helping you map out the general stages of a student visa application using official authority checklists.',
      'Organizing personal planning timelines so key dates and required tasks stay visible.',
      'Preparing practical document organization habits before you submit through official channels.',
      'Flagging when a question calls for official authority guidance or qualified legal advice.',
    ],
    prepareItems: [
      'Confirmation of the stage you are at in your application process.',
      'Any specific process questions you would like explained in plain language.',
      'Notes on timelines you are working toward based on official instructions you have received.',
      'Do not upload passport scans, financial statements, or private ID numbers on this website.',
    ],
    nextStepNote:
      'Share a brief overview of your stage and questions through the consultation request form. Always verify current rules directly with official authorities.',
    pricingLabel: SITE_CONFIG.pricingNote,
    ctaLabel: 'Request visa guidance',
    enquiryValue: 'Visa process guidance',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Share your starting point',
    description:
      'Tell us whether you are exploring university options, preparing applications, or looking for clarity on the visa process.',
    outcomeNote: 'No sensitive documents needed at this stage.',
  },
  {
    number: '02',
    title: 'Clarify the steps ahead',
    description:
      'We break the process down into plain language so you and your family understand what comes first and what still needs checking.',
    outcomeNote: 'Built around official requirements, not guesswork.',
  },
  {
    number: '03',
    title: 'Organize your preparation',
    description:
      'Work through a clear sequence of tasks, realistic timelines, and checklists tailored to the questions you bring.',
    outcomeNote: 'Focused on practical readiness at your own pace.',
  },
  {
    number: '04',
    title: 'Move forward with official channels',
    description:
      'You remain in control of every submission. Universities and relevant government authorities review applications and make all final decisions.',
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
    id: 'organize-your-application-folder',
    category: 'Student Planning',
    title: 'How to organize your university application timeline without feeling rushed',
    summary:
      'A calm, practical way to gather official requirements, track key dates, and keep family discussions focused before submitting any application.',
    readingTime: '4 min read',
    featured: true,
    image: SITE_CONFIG.assets.plannerGuideImageUrl,
    imageAlt: SITE_CONFIG.assets.plannerGuideImageAlt,
    keyPoints: [
      'Start with one central checklist sourced directly from each university’s official website.',
      'Separate tasks into “needs research”, “in progress”, and “ready to double-check”.',
      'Keep personal notes separate from sensitive original documents until you are ready to submit through official portals.',
    ],
    paragraphs: [
      'Applying to university can feel crowded when information arrives from multiple websites, friends, and group chats at the same time. A simple planning system reduces stress before you even start filling out forms.',
      'Begin by listing the programs you are genuinely curious about and copying their published application requirements straight from official university pages. Note the date you checked each page, because requirements and deadlines can change.',
      'Work backward from the earliest official deadline and assign small weekly milestones rather than trying to finish everything in one weekend. Leave buffer time for proofreading, asking questions, and confirming any technical requirements on the university portal.',
      'If family members are helping you weigh options, keep a shared summary note comparing practical factors—such as program structure, location, and official instructions—so everyone is looking at the same verified facts.',
    ],
  },
  {
    id: 'questions-to-ask-before-choosing-a-program',
    category: 'Admissions',
    title: 'Five practical questions to ask before shortlisting universities',
    summary:
      'Move past guesswork by checking course structure, official entry requirements, timelines, and support services directly at the source.',
    readingTime: '3 min read',
    keyPoints: [
      'Verify entry requirements directly on the official university website.',
      'Check how course content aligns with your interests, not only its title.',
      'Review application windows early so you have time to prepare thoughtfully.',
    ],
    paragraphs: [
      'A strong shortlist does not need to be long. What matters is that every option on your list fits your goals and that you understand its published entry requirements clearly.',
      'Ask: Does the curriculum cover the topics I actually want to study? Are the official prerequisites clear? What is the exact application window, and are there separate stages for submitting supporting records?',
      'It also helps to note how each institution communicates with prospective students and where official guidance on fees, housing, or academic calendars is published. Keeping these notes side by side makes family conversations much calmer.',
    ],
  },
  {
    id: 'understanding-visa-process-basics',
    category: 'Visa Preparation',
    title: 'Why checking official authority checklists first saves time in the visa process',
    summary:
      'Visa rules and document lists are maintained by official government authorities and can change. Here is how to build a reliable preparation habit.',
    readingTime: '4 min read',
    keyPoints: [
      'Always treat the official government or embassy website as your primary source of truth.',
      'Avoid relying on outdated screenshots or informal forum summaries for critical requirements.',
      'Seek qualified legal advice whenever a situation involves complex immigration questions.',
    ],
    paragraphs: [
      'Unlike general study tips, student visa rules are specific to each jurisdiction and may be updated without notice. The safest habit is to read the latest checklist directly on the relevant government authority’s official website.',
      'Write down each listed requirement in order, check how documents must be formatted or submitted, and confirm whether translations or appointments are described in the official instructions.',
      'Remember that education consultancies provide practical process guidance—not legal representation and never outcome guarantees. Final visa decisions are made exclusively by the relevant authorities.',
    ],
  },
  {
    id: 'supporting-a-student-as-a-family',
    category: 'Family Guide',
    title: 'How families can support students without adding unnecessary pressure',
    summary:
      'Simple ways parents and relatives can stay informed, ask helpful questions, and keep big education decisions collaborative.',
    readingTime: '3 min read',
    keyPoints: [
      'Agree on a weekly check-in time instead of daily status reminders.',
      'Clarify what information the student needs help organizing versus deciding independently.',
      'Encourage questions early so uncertainties are addressed before deadlines arrive.',
    ],
    paragraphs: [
      'When a student prepares for university, families often want to help with every detail right away. Setting up a calm rhythm—such as one short weekly conversation to review progress and open questions—helps everyone feel involved without overwhelm.',
      'Focus early discussions on realistic priorities: what matters most in a study environment, what timelines feel workable, and which official sources you will check together.',
      'Keeping the focus on clarity and steady preparation helps students build confidence whether they are comparing their first programs or getting ready for formal application steps.',
    ],
  },
  {
    id: 'common-document-organization-mistakes',
    category: 'Student Planning',
    title: 'Keeping application documents organized: simple naming and checklist habits',
    summary:
      'Avoid last-minute scrambling by keeping clean copies, checking file requirements, and double-checking names and dates carefully.',
    readingTime: '3 min read',
    keyPoints: [
      'Check official file format and size notes before preparing uploads.',
      'Confirm that personal details match your official identification consistently.',
      'Store sensitive identity records securely rather than sending them through public web forms.',
    ],
    paragraphs: [
      'Small administrative oversights—like uploading an outdated draft or saving files with confusing titles—are easy to prevent with a consistent naming habit.',
      'Use clear, descriptive filenames that include the document type and version date, and keep a separate checklist noting which version you submitted where.',
      'Equally important: protect your privacy. Only share sensitive identity or financial documents through secure, verified official channels when required.',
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
    id: 'what-does-youth-reset-do',
    category: 'Guidance Scope',
    question: 'What does YOUTH RESET help with?',
    answer:
      'YOUTH RESET provides university admission guidance and practical support through the student visa process. We help students and families understand their options, organize preparation steps, and approach official applications more clearly.',
  },
  {
    id: 'do-you-guarantee-outcomes',
    category: 'Guidance Scope',
    question: 'Do you guarantee university admission, scholarships, or visa approval?',
    answer:
      'No. We do not guarantee university admission, scholarships, or visa approval. Every decision is made independently by the relevant university or government authority based on their official criteria.',
  },
  {
    id: 'is-this-legal-advice',
    category: 'Guidance Scope',
    question: 'Do you provide legal representation for immigration or visa matters?',
    answer:
      'No. YOUTH RESET offers practical guidance and organizational support—not legal representation or immigration law advice. For formal legal advice or complex cases, please consult a qualified legal professional or official authority.',
  },
  {
    id: 'how-do-we-start',
    category: 'Getting Started',
    question: 'How do I get started if I am not sure what to study or where to begin?',
    answer:
      'That is completely normal. Send a brief enquiry or consultation request mentioning your current stage and main questions. You do not need finalized plans or documents to ask for initial clarity.',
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
      'Yes. We welcome students and family members together, since university and visa planning often involves shared questions and family discussions.',
  },
  {
    id: 'what-should-i-prepare',
    category: 'Preparation',
    question: 'What should I prepare before requesting a consultation?',
    answer:
      'A short summary of your goals, your current stage (exploring options, preparing an application, or reviewing visa steps), and any key questions you want explained. Please do not submit sensitive identity documents through the website forms.',
  },
  {
    id: 'country-rules',
    category: 'Preparation',
    question: 'Do you publish country-specific visa rules or processing times on this website?',
    answer:
      'No. Immigration rules, checklists, and timelines can change frequently. We encourage checking the relevant official government or embassy website directly for the most current requirements.',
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
    title: '2. Information Collected Through Forms',
    paragraphs: [
      'On this website prototype, forms are set up to request basic enquiry details such as a name, email address or phone number, general area of study interest, and a short message. Forms on this site are intentionally not designed to collect passport numbers, identity scans, or financial records.',
      '[ADD VERIFIED DESCRIPTION OF WHAT DATA IS ACTUALLY COLLECTED, STORED, AND PROCESSED ONCE LIVE FORMS ARE CONNECTED.]',
    ],
  },
  {
    id: 'how-information-is-used',
    title: '3. How Information May Be Used',
    paragraphs: [
      '[CONFIRM AND DOCUMENT HOW YOUTH RESET RESPONDS TO ENQUIRIES, SCHEDULES CONSULTATIONS, AND COMMUNICATES WITH STUDENTS OR FAMILIES.]',
      'Include clear information about whether any third-party email, messaging, scheduling, or hosting providers receive submitted details.',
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
      `Verified privacy contact email: ${SITE_CONFIG.contact.email}`,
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
      'YOUTH RESET provides guidance and practical support for university admission planning and navigating the student visa process. Nothing on this website constitutes legal advice or legal representation.',
      'YOUTH RESET does not guarantee university admission, scholarships, funding, processing times, or visa approval. All decisions rest solely with the relevant universities and government or immigration authorities.',
    ],
  },
  {
    id: 'official-sources',
    title: '3. Accuracy of Information and Official Sources',
    paragraphs: [
      'General articles and FAQs on this site are intended for planning orientation only. Admission requirements, tuition fees, deadlines, and visa regulations change over time and must always be verified directly with official universities and government authorities.',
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
      'Visitors should provide accurate general contact details when submitting enquiries and must avoid submitting sensitive identity, passport, or financial documents through public website forms.',
      '[ADD VERIFIED ACCEPTABLE USE, CANCELLATION, AND REFUND POLICIES IF APPLICABLE.]',
    ],
  },
  {
    id: 'contact',
    title: '6. Contact Information',
    paragraphs: [
      `City: ${SITE_CONFIG.location.city} (${SITE_CONFIG.location.streetAddress})`,
      `Email: ${SITE_CONFIG.contact.email}`,
      `Phone: ${SITE_CONFIG.contact.phone}`,
      'Effective date: [ADD VERIFIED EFFECTIVE DATE]',
    ],
  },
];
