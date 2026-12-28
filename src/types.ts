export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'stories'
  | 'resources'
  | 'faqs'
  | 'contact'
  | 'book'
  | 'privacy'
  | 'terms';

export interface RouteMeta {
  id: PageRoute;
  label: string;
  title: string;
  description: string;
  hash: string;
}

export interface ServiceDetail {
  id: 'admissions' | 'visa';
  indexLabel: string;
  title: string;
  shortTitle: string;
  summary: string;
  audienceNote: string;
  supportItems: string[];
  prepareItems: string[];
  nextStepNote: string;
  pricingLabel: string;
  ctaLabel: string;
  enquiryValue: string;
}

export interface JourneyStep {
  number: string;
  title: string;
  description: string;
  outcomeNote: string;
}

export interface StudyStage {
  id: string;
  index: string;
  title: string;
  summary: string;
  focusQuestions: string[];
  enquiryValue: string;
}

export interface ScopeComparison {
  included: string[];
  notIncluded: string[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  hint: string;
}

export interface PreparationChecklistGroup {
  id: 'admissions' | 'visa';
  label: string;
  title: string;
  description: string;
  items: ChecklistItem[];
}

export interface ArticleItem {
  id: string;
  category: 'Admissions' | 'Visa Preparation' | 'Student Planning' | 'Family Guide';
  title: string;
  summary: string;
  readingTime: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  keyPoints: string[];
  paragraphs: string[];
}

export interface FaqItem {
  id: string;
  category: 'Getting Started' | 'Guidance Scope' | 'Preparation' | 'Availability';
  question: string;
  answer: string;
}

export interface StoryPlaceholder {
  id: string;
  slotLabel: string;
  promptTitle: string;
  promptNote: string;
  fieldsToAdd: string[];
}

export interface TeamPlaceholder {
  id: string;
  roleSlot: string;
  description: string;
}

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  reviewNote?: string;
}

export interface DestinationOption {
  id: string;
  name: string;
  regionLabel: string;
  overview: string;
  officialDomainTip: string;
}

export interface StudyField {
  id: string;
  title: string;
  examples: string;
}

export interface TimelinePhase {
  phase: string;
  windowLabel: string;
  title: string;
  summary: string;
  tasks: string[];
}

export interface DocumentCategory {
  id: string;
  stage: 'Admissions' | 'Visa Planning' | 'Both Stages';
  title: string;
  summary: string;
  examples: string[];
}

export interface ParentPillar {
  title: string;
  description: string;
}

export interface ReadinessQuestion {
  id: string;
  prompt: string;
  helpText: string;
  category: 'admissions' | 'visa';
}

export interface OfficialPortal {
  id: string;
  name: string;
  domain: string;
  url: string;
  purpose: string;
}
