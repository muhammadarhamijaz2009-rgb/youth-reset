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
