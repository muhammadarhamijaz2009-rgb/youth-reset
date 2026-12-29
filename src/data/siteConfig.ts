import heroAdvisingImg from '../assets/images/navy_hero_advising_1798530194035.jpg';
import campusPlanningImg from '../assets/images/campus_planning_table_1798479552555.jpg';
import familyPlanningImg from '../assets/images/editorial_study_lounge_1798532048132.jpg';
import germanyCampusImg from '../assets/images/germany_study_banner_1798530193982.jpg';
import consultationOfficeImg from '../assets/images/consultation_office_interior_1798481176284.jpg';
import advisorDeskImg from '../assets/images/advisor_desk_setup_1798481177144.jpg';
import officialBannerImg from '../assets/images/youth_reset_official_banner.jpg';
import founderPortraitImg from '../assets/images/youth_reset_founder_clean.jpg';

/**
 * Centralized editable business details for YOUTH RESET.
 * Focus: Germany university admissions and student visa process guidance (study only).
 *
 * IMPORTANT: Update `contact` or `social` below ONCE and every Email, Phone, WhatsApp button,
 * Footer, Contact page, and Booking page updates automatically.
 */

export const SITE_CONFIG = {
  businessName: 'YOUTH RESET',
  slogan: 'Rebuild · Empower · Evolve',
  founder: {
    name: 'Ghulam Ullah Tabasum',
    role: 'Founder & Study Abroad Mentor',
    bio: 'Leads YOUTH RESET to help students and families map their abroad study road map clearly—sharing practical guidance on German university admissions, uni-assist, anabin degree recognition, language expectations, scholarships, and student visa checklists.',
    portraitAlt: 'Ghulam Ullah Tabasum, Founder of YOUTH RESET',
  },
  category: 'Germany university admission & study visa guidance (study only)',
  tagline: 'To help students for their abroad study road map.',
  shortDescription:
    'YOUTH RESET supports students and families focused exclusively on studying in Germany—helping you explore German degree programs, prepare university applications, and navigate the student visa process step by step.',

  availability: {
    label: 'Open 24 hours for enquiries and support',
    shortLabel: 'Open 24 hours for enquiries',
    note: 'You can send an enquiry any time, day or night. Open 24 hours reflects enquiry availability; response times may vary.',
  },

  location: {
    city: 'Lahore, Pakistan',
    streetAddress: '[ADD VERIFIED STREET ADDRESS OR MARK AS ONLINE-FIRST]',
    hasVerifiedStreetAddress: false,
    locationNote:
      'Based in Lahore, Pakistan. No street address has been published yet; update with your verified office address or online-first note before launch.',
  },

  contact: {
    phone: '+92 371 3328093',
    phoneHref: 'tel:+923713328093' as string | null,
    whatsapp: '+92 371 3328093',
    whatsappHref: 'https://wa.me/923713328093' as string | null,
    email: 'youthreset@gmail.com',
    emailHref: 'mailto:youthreset@gmail.com?subject=Germany%20Study%20Question%20-%20YOUTH%20RESET' as
      | string
      | null,
    isPlaceholderEmail: false,
  },

  social: {
    instagram: '@ghulamullahtabasum',
    instagramHref: 'https://www.instagram.com/ghulamullahtabasum/' as string | null,
    facebook: 'Youth Reset Study Hub',
    facebookHref: 'https://www.facebook.com/search/pages/?q=Youth%20Reset%20Study%20Hub' as
      | string
      | null,
    facebookNote: 'Search link — replace with exact page URL anytime.',
    youtube: 'Youth Reset (@youthreset)',
    youtubeHref: 'https://www.youtube.com/results?search_query=Youth+Reset+Ghulam+Ullah+Tabasum' as
      | string
      | null,
    youtubeNote: 'Search link — replace with exact channel handle URL anytime.',
  },

  // Keep `hasVerifiedRating` false until genuine approved reviews and a verifiable source exist.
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
    'Draft template awaiting business and legal review before publication. Confirm legal entity name, street address, privacy terms, and service policies.',

  assets: {
    officialBannerUrl: officialBannerImg,
    officialBannerAlt:
      'YOUTH RESET — Rebuild, Empower, Evolve banner featuring founder Ghulam Ullah Tabasum',
    founderPortraitUrl: founderPortraitImg,
    founderPortraitAlt: 'Portrait of Ghulam Ullah Tabasum, Founder of YOUTH RESET',
    heroImageUrl: heroAdvisingImg,
    heroImageAlt:
      'A Pakistani student and an education advisor reviewing Germany study plans together across a walnut desk in a modern navy-accented office',
    plannerGuideImageUrl: campusPlanningImg,
    plannerGuideImageAlt:
      'A neat cream notebook, brass pen, open university brochure, and cup of tea on a sunlit wooden study desk',
    familyImageUrl: familyPlanningImg,
    familyImageAlt:
      'A calm sunlit family consultation room featuring a walnut meeting table, four deep navy upholstered chairs, a brass lamp, olive plant, and floor-to-ceiling windows looking out to a green courtyard',
    germanyCampusImageUrl: germanyCampusImg,
    germanyCampusImageAlt:
      'A sunlit German university courtyard featuring historic limestone architecture beside a modern glass library with students walking along the paved path',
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
