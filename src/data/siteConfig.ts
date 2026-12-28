/**
 * Centralized editable business details for YOUTH RESET.
 * Replace each bracketed placeholder value with verified information before launch.
 * Never display placeholder values as verified facts.
 */

export const SITE_CONFIG = {
  businessName: 'YOUTH RESET',
  category: 'University admission and visa guidance',
  tagline: 'Clear guidance for university admissions and the visa process.',
  shortDescription:
    'YOUTH RESET supports students as they explore university options, prepare their applications, and navigate the visa process. We aim to make each step easier to understand through clear guidance and practical support for students and families.',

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
      'Based in Lahore, Pakistan. No street address has been published yet; update this field in siteConfig.ts once verified.',
  },

  // Replace these exact placeholders once verified contact channels are ready.
  contact: {
    phone: '[ADD VERIFIED CONTACT NUMBER]',
    phoneHref: null as string | null,
    whatsapp: '[ADD VERIFIED WHATSAPP NUMBER]',
    whatsappHref: null as string | null,
    email: '[ADD VERIFIED EMAIL ADDRESS]',
    emailHref: null as string | null,
  },

  // Social links remain non-clickable placeholders until verified URLs are provided.
  // Additional social platforms are omitted until supplied.
  social: {
    instagram: '[ADD VERIFIED INSTAGRAM URL]',
    instagramHref: null as string | null,
    facebook: '[ADD VERIFIED FACEBOOK URL]',
    facebookHref: null as string | null,
  },

  // Owner requested a 5-star display, but no verified review source has been supplied yet.
  // Keep `hasVerifiedRating` false until genuine approved reviews and a verifiable source exist.
  reviews: {
    hasVerifiedRating: false,
    verifiedRatingLabel: null as string | null,
    verifiedSourceLabel: null as string | null,
    verifiedCountLabel: null as string | null,
    statusHeading: 'Ready for verified student feedback',
    statusNote:
      'No verified rating or public review count is displayed yet. Once genuine, approved testimonials and a verified review source are supplied, they can be published here.',
  },

  pricingNote: 'Contact us for details',

  disclaimer: {
    short:
      'YOUTH RESET provides guidance and practical support only. We do not provide legal representation and cannot guarantee university admission, scholarships, or visa approval. All decisions are made solely by universities and relevant government authorities.',
    title: 'Important notice about decisions and guidance',
    full: 'YOUTH RESET offers educational guidance for university admissions and support with navigating the student visa process. We are not a law firm, do not provide legal representation, and do not guarantee admission, scholarships, or visa approval. Final decisions rest exclusively with the relevant universities and government or immigration authorities.',
  },

  copyrightOwner: 'YOUTH RESET',
  legalReviewNote:
    'Draft template awaiting business and legal review before publication. Replace all bracketed placeholders and confirm actual data, privacy, and service terms.',

  assets: {
    heroImageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCvES3c-okCOL25uZgWdD9QX4OMYi5TIeUkKo9X0SNL0mCkV0P1v-JmBUHbvs0rVwoeNOySS9dB4bf3T-t5n4xN3F2ExAIlfhIPzTzG_7l5QkkJIfIh7ptE3evELzOBk_5hWXWBlZKS7gOcORC5Kplj_3GLTnbxY-5HrEztUlsZCYG1FIvaTuvX6YelRHQvVlHIZF9OSV-0hClAmtnGgQBc2xIlLYBhhXqy0m1QlN3jt5bjjx-4thfx',
    heroImageAlt:
      'A young student and an education advisor reviewing university application notes together at a sunlit wooden table',
    plannerGuideImageUrl: '/src/assets/images/planner-guide.jpg',
    plannerGuideImageAlt:
      'An open academic planner and organized document folder on a cream desk',
  },
} as const;
