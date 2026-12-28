import heroAdvisingImg from '../assets/images/hero_advising_session_1798479552136.jpg';
import campusPlanningImg from '../assets/images/campus_planning_table_1798479552555.jpg';
import familyPlanningImg from '../assets/images/family_planning_discussion_1798479875652.jpg';
import germanyCampusImg from '../assets/images/germany_university_campus_1798480070919.jpg';
import consultationOfficeImg from '../assets/images/consultation_office_interior_1798481176284.jpg';
import advisorDeskImg from '../assets/images/advisor_desk_setup_1798481177144.jpg';

/**
 * Centralized editable business details for YOUTH RESET.
 * Focus: Germany university admissions and student visa process guidance (study only).
 *
 * IMPORTANT: Update `contact` below ONCE and every Email, Phone, WhatsApp button,
 * Footer, Contact page, and Booking page updates automatically.
 * Never display placeholder details as verified facts.
 */

export const SITE_CONFIG = {
  businessName: 'YOUTH RESET',
  category: 'Germany university admission & study visa guidance (study only)',
  tagline: 'Clear guidance for studying in Germany and the student visa process.',
  shortDescription:
    'YOUTH RESET supports students and families focused exclusively on studying in Germany—helping you explore German degree programs, prepare university applications, and navigate the student visa process step by step.',

  availability: {
    label: 'Available 24/7 for enquiries and support',
    shortLabel: '24/7 enquiry availability',
    note: 'You can send an enquiry any time, day or night. Availability means messages are welcome 24 hours a day, seven days a week; response times may vary.',
  },

  location: {
    city: 'Lahore, Pakistan',
    streetAddress: '[ADD VERIFIED STREET ADDRESS OR MARK AS ONLINE-FIRST]',
    hasVerifiedStreetAddress: false,
    locationNote:
      'Based in Lahore, Pakistan. No street address has been published yet; update with your verified office address or online-first note before launch.',
  },

  // Replace these values with your verified contact details before launch.
  // Example WhatsApp URL format: 'https://wa.me/923001234567' (digits only, with country code)
  // Example Phone URL format: 'tel:+923001234567'
  contact: {
    phone: '[ADD VERIFIED CONTACT NUMBER]',
    phoneHref: null as string | null,
    whatsapp: '[ADD VERIFIED WHATSAPP NUMBER]',
    whatsappHref: null as string | null,
    email: 'contact@example.com',
    emailHref: 'mailto:contact@example.com?subject=Germany%20Study%20Question%20-%20YOUTH%20RESET' as
      | string
      | null,
    isPlaceholderEmail: true,
  },

  // Social links remain non-clickable placeholders until verified URLs are provided.
  social: {
    instagram: '[ADD VERIFIED INSTAGRAM URL]',
    instagramHref: null as string | null,
    facebook: '[ADD VERIFIED FACEBOOK URL]',
    facebookHref: null as string | null,
  },

  // Keep `hasVerifiedRating` false until genuine approved reviews and a verifiable source exist.
  // The showcase preview cards below are explicitly labeled as illustrative demo layout only.
  reviews: {
    hasVerifiedRating: false,
    verifiedRatingLabel: null as string | null,
    verifiedSourceLabel: null as string | null,
    verifiedCountLabel: null as string | null,
    statusHeading: 'Student review showcase (demo preview)',
    statusNote:
      'These 5-star cards demonstrate the final layout for genuine student and family feedback. No verified rating or real review count is claimed until approved, verified testimonials are added.',
  },

  pricingNote: 'Contact us for details',

  disclaimer: {
    short:
      'YOUTH RESET provides guidance for Germany study pathways and student visas only (not work, tourist, or residency visas). We do not provide legal representation and cannot guarantee university admission, scholarships, or visa approval. All decisions are made solely by German universities and relevant official authorities.',
    title: 'Important notice about Germany study guidance & decisions',
    full: 'YOUTH RESET offers educational guidance strictly for university admissions in Germany and navigating the German student visa process (study pathways only). We do not handle work, tourist, family reunion, or permanent residency visas, do not provide legal representation, and do not guarantee admission, scholarships, appointment dates, or visa approval. Final decisions rest exclusively with German universities and official German government or consular authorities.',
  },

  copyrightOwner: 'YOUTH RESET',
  legalReviewNote:
    'Draft template awaiting business and legal review before publication. Replace all bracketed placeholders and confirm actual data, privacy, and service terms.',

  assets: {
    heroImageUrl: heroAdvisingImg,
    heroImageAlt:
      'A university student and an education advisor reviewing application checklists together at a sunlit wooden table',
    plannerGuideImageUrl: campusPlanningImg,
    plannerGuideImageAlt:
      'A neat cream notebook, brass pen, open university brochure, and cup of tea on a sunlit wooden study desk',
    familyImageUrl: familyPlanningImg,
    familyImageAlt:
      'A university student discussing application plans with her parents around a sunlit wooden table with notebooks and a laptop',
    germanyCampusImageUrl: germanyCampusImg,
    germanyCampusImageAlt:
      'A sunlit German university campus courtyard featuring sandstone architecture and a modern glass library with students walking in the distance',
    consultationOfficeImageUrl: consultationOfficeImg,
    consultationOfficeImageAlt:
      'A sunlit boutique study consultation office with a warm oak desk, deep teal armchair, cream chairs, brass lamp, and potted olive tree',
    advisorDeskImageUrl: advisorDeskImg,
    advisorDeskImageAlt:
      'A calm consultation table prepared with two cups of warm tea, a cream notebook, brass pen, teal linen folder, and closed laptop beside a bright window',
  },
} as const;

/**
 * Safely constructs a mailto URL using the centralized email address in SITE_CONFIG.
 */
export function buildEmailHref(subject?: string, body?: string): string {
  const email = SITE_CONFIG.contact.email;
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return params.length > 0 ? `mailto:${email}?${params.join('&')}` : `mailto:${email}`;
}

/**
 * Safely constructs a WhatsApp URL from SITE_CONFIG.contact.whatsappHref without duplicating `?text=`.
 * Returns null if no verified WhatsApp link has been configured yet.
 */
export function buildWhatsAppHref(message?: string): string | null {
  const base = SITE_CONFIG.contact.whatsappHref;
  if (!base) return null;
  if (!message) return base;
  try {
    const parsed = new URL(base);
    parsed.searchParams.set('text', message);
    return parsed.toString();
  } catch {
    const separator = base.includes('?') ? '&' : '?';
    return `${base}${separator}text=${encodeURIComponent(message)}`;
  }
}
