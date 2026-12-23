/**
 * Central business configuration for Shonelanga Auto Repair.
 * Only confirmed business information is stored here.
 */

export interface ResponsiveImageAsset {
  src: string;
  srcSm: string;
  srcSet: string;
  width: number;
  height: number;
}

export const BRAND_ASSETS = {
  /** Official horizontal transparent logo (800×258, exact ratio preserved) */
  officialHorizontalLogo: '/brand/shonelanga-logo-header.png',
  officialLogoWidth: 800,
  officialLogoHeight: 258,

  /** Standalone gear-and-spanner mark cropped directly from official supplied asset */
  officialStandaloneMark: '/brand/shonelanga-mark.png',
  officialMarkWidth: 591,
  officialMarkHeight: 682,

  /** Dedicated 1200×630 JPEG social sharing image */
  socialShareImage: '/images/shonelanga-social.jpg',

  images: {
    heroWorkshop: {
      src: '/images/hero-workshop.webp',
      srcSm: '/images/hero-workshop-sm.webp',
      srcSet: '/images/hero-workshop-sm.webp 900w, /images/hero-workshop.webp 1376w',
      width: 1376,
      height: 768,
    } satisfies ResponsiveImageAsset,
    mechanicalRepairs: {
      src: '/images/mechanical-repairs.webp',
      srcSm: '/images/mechanical-repairs-sm.webp',
      srcSet:
        '/images/mechanical-repairs-sm.webp 640w, /images/mechanical-repairs.webp 1080w',
      width: 1080,
      height: 806,
    } satisfies ResponsiveImageAsset,
    brakeRepairs: {
      src: '/images/brake-repairs.webp',
      srcSm: '/images/brake-repairs-sm.webp',
      srcSet: '/images/brake-repairs-sm.webp 640w, /images/brake-repairs.webp 1080w',
      width: 1080,
      height: 806,
    } satisfies ResponsiveImageAsset,
    suspensionRepairs: {
      src: '/images/suspension-repairs.webp',
      srcSm: '/images/suspension-repairs-sm.webp',
      srcSet:
        '/images/suspension-repairs-sm.webp 640w, /images/suspension-repairs.webp 1080w',
      width: 1080,
      height: 806,
    } satisfies ResponsiveImageAsset,
    engineServicing: {
      src: '/images/engine-servicing.webp',
      srcSm: '/images/engine-servicing-sm.webp',
      srcSet:
        '/images/engine-servicing-sm.webp 640w, /images/engine-servicing.webp 1080w',
      width: 1080,
      height: 806,
    } satisfies ResponsiveImageAsset,
    enginePerformance: {
      src: '/images/engine-performance.webp',
      srcSm: '/images/engine-performance-sm.webp',
      srcSet:
        '/images/engine-performance-sm.webp 640w, /images/engine-performance.webp 1080w',
      width: 1080,
      height: 806,
    } satisfies ResponsiveImageAsset,
    startingProblems: {
      src: '/images/starting-problems.webp',
      srcSm: '/images/starting-problems-sm.webp',
      srcSet:
        '/images/starting-problems-sm.webp 640w, /images/starting-problems.webp 1080w',
      width: 1080,
      height: 806,
    } satisfies ResponsiveImageAsset,
    workshopDetail: {
      src: '/images/workshop-detail.webp',
      srcSm: '/images/workshop-detail-sm.webp',
      srcSet:
        '/images/workshop-detail-sm.webp 640w, /images/workshop-detail.webp 1080w',
      width: 1080,
      height: 725,
    } satisfies ResponsiveImageAsset,
  },
} as const;

export const BUSINESS = {
  /** Configured automatically when VITE_SITE_URL is set at build time (e.g. 'https://example.co.za') */
  siteUrl: (import.meta.env?.VITE_SITE_URL ?? '').replace(/\/+$/, ''),
  name: 'Shonelanga Auto Repair',
  tagline: 'Your local mechanic.',
  owner: 'Shaun Marais',
  ownerFirstName: 'Shaun',
  region: 'KwaZulu-Natal',
  country: 'South Africa',
  serviceAreas: ['Empangeni', 'Richards Bay'] as const,
  serviceAreasLabel: 'Empangeni and Richards Bay',
  whatsappDisplay: '078 925 0125',
  whatsappInternational: '+27 78 925 0125',
  whatsappDigits: '27789250125',
  whatsappBaseUrl: 'https://wa.me/27789250125',
  defaultWhatsAppMessage:
    'Hi Shaun, I found Shonelanga Auto Repair online and would like to enquire about my vehicle.',
} as const;

/**
 * Generates an encoded WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message?: string): string {
  const text = (message ?? BUSINESS.defaultWhatsAppMessage).trim();
  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export interface ServiceItem {
  id: 'mechanical' | 'brakes' | 'suspension' | 'servicing';
  number: string;
  title: string;
  description: string;
  image: ResponsiveImageAsset;
  imageAlt: string;
  whatsappMessage: string;
  iconName: 'wrench' | 'disc' | 'gauge' | 'droplets';
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'mechanical',
    number: '01',
    title: 'Mechanical Repairs',
    description:
      'Having trouble with your vehicle? Get mechanical problems inspected and discuss the appropriate repair options.',
    image: BRAND_ASSETS.images.mechanicalRepairs,
    imageAlt:
      'Mechanic in black nitrile gloves using a chrome ratchet and socket on a vehicle engine',
    whatsappMessage:
      'Hi Shaun, I found Shonelanga Auto Repair online and would like to enquire about mechanical repairs.',
    iconName: 'wrench',
  },
  {
    id: 'brakes',
    number: '02',
    title: 'Brake Repairs',
    description:
      'Experiencing squealing, grinding or unusual braking behaviour? Arrange for your braking system to be inspected.',
    image: BRAND_ASSETS.images.brakeRepairs,
    imageAlt:
      'Close-up of an installed ventilated automotive brake disc and yellow brake caliper with the wheel removed',
    whatsappMessage:
      'Hi Shaun, I found Shonelanga Auto Repair online and would like to enquire about brake repairs.',
    iconName: 'disc',
  },
  {
    id: 'suspension',
    number: '03',
    title: 'Suspension Repairs',
    description:
      'Knocking sounds, excessive bouncing or an uncomfortable ride? Have your suspension components checked.',
    image: BRAND_ASSETS.images.suspensionRepairs,
    imageAlt:
      'Close-up of an installed automotive suspension strut with a yellow coil spring inside a wheel arch',
    whatsappMessage:
      'Hi Shaun, I found Shonelanga Auto Repair online and would like to enquire about suspension repairs.',
    iconName: 'gauge',
  },
  {
    id: 'servicing',
    number: '04',
    title: 'Engine Servicing',
    description:
      "Help maintain your engine's performance with routine servicing appropriate to your vehicle.",
    image: BRAND_ASSETS.images.engineServicing,
    imageAlt:
      'Golden motor oil pouring from an unbranded bottle into a vehicle engine oil filler opening',
    whatsappMessage:
      'Hi Shaun, I found Shonelanga Auto Repair online and would like to enquire about engine servicing.',
    iconName: 'droplets',
  },
];

export interface CommonProblemItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: ResponsiveImageAsset;
  imageAlt: string;
  problemCategoryId:
    | 'braking'
    | 'suspension'
    | 'servicing'
    | 'engine-performance'
    | 'starting';
}

export const COMMON_PROBLEMS: CommonProblemItem[] = [
  {
    id: 'squealing-brakes',
    number: '01',
    title: 'Brakes squealing?',
    description:
      'Unusual squealing, grinding or a change in pedal feel can point to wear or contamination in the braking system.',
    image: BRAND_ASSETS.images.brakeRepairs,
    imageAlt: 'Ventilated steel brake disc and yellow brake caliper assembly',
    problemCategoryId: 'braking',
  },
  {
    id: 'knocking-bumps',
    number: '02',
    title: 'Hearing a knock over bumps?',
    description:
      'Clunks, knocks or excessive bouncing over uneven roads are often linked to worn suspension components.',
    image: BRAND_ASSETS.images.suspensionRepairs,
    imageAlt: 'Vehicle suspension strut and yellow coil spring assembly',
    problemCategoryId: 'suspension',
  },
  {
    id: 'overdue-service',
    number: '03',
    title: 'Overdue for a service?',
    description:
      'Keeping up with manufacturer service intervals helps protect engine components and long-term reliability.',
    image: BRAND_ASSETS.images.engineServicing,
    imageAlt: 'Fresh golden motor oil pouring into a clean engine bay',
    problemCategoryId: 'servicing',
  },
  {
    id: 'engine-rough',
    number: '04',
    title: 'Engine running rough?',
    description:
      'Rough idling, hesitation or loss of power may relate to ignition, fuel delivery, air intake or sensors.',
    image: BRAND_ASSETS.images.enginePerformance,
    imageAlt:
      'Used automotive spark plug held between black protective gloved fingertips against a blurred engine bay',
    problemCategoryId: 'engine-performance',
  },
  {
    id: 'struggling-to-start',
    number: '05',
    title: 'Car struggling to start?',
    description:
      'Slow cranking, clicking sounds or intermittent starting often start with the battery, connections or starter system.',
    image: BRAND_ASSETS.images.startingProblems,
    imageAlt:
      'Vehicle 12-volt battery positive terminal post with metal clamp and red-insulated cable connected',
    problemCategoryId: 'starting',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'services',
    question: 'What services do you offer?',
    answer:
      'Shonelanga Auto Repair focuses on four core areas: mechanical repairs, brake repairs, suspension repairs and routine engine servicing. If you are unsure which category your issue fits into, send Shaun a short description on WhatsApp.',
  },
  {
    id: 'areas',
    question: 'Which areas do you serve?',
    answer:
      'Shonelanga Auto Repair serves vehicle owners in Empangeni and Richards Bay, KwaZulu-Natal, South Africa.',
  },
  {
    id: 'quote',
    question: 'How do I request a quotation?',
    answer:
      'Complete the quotation enquiry form on this page or message Shaun directly on WhatsApp at 078 925 0125 (+27 78 925 0125). The form prepares a structured WhatsApp message for you to review and send. Please note that quotations depend on the vehicle details and may require a physical inspection.',
  },
  {
    id: 'info-to-send',
    question: 'What information should I send on WhatsApp?',
    answer:
      'Helpful details include your vehicle make, model, year, approximate mileage in kilometres, your area (Empangeni or Richards Bay), and a brief description of the noise, warning light or service needed.',
  },
  {
    id: 'unusual-noise',
    question: 'Can you help me identify an unusual vehicle noise?',
    answer:
      'You can start with the interactive vehicle assistant on this page to explore possible causes based on your symptoms. Because noises and vibrations can have more than one cause, a physical inspection is needed to confirm the exact issue before any repair work is decided.',
  },
  {
    id: 'service-interval',
    question: 'How do I know when my vehicle needs a service?',
    answer:
      "Service intervals depend on your vehicle's manufacturer guidelines, specific model, engine type and everyday operating conditions. Check your owner's manual or service book if available. If you are unsure when the last service was completed, you can message Shaun to discuss an inspection or routine service.",
  },
  {
    id: 'photos-videos',
    question: 'Can I send photographs or videos of my vehicle?',
    answer:
      'Yes, once WhatsApp opens you are welcome to attach clear photos or a short video (for example, a dashboard warning light or a noise you have safely recorded while parked). Only record or photograph your vehicle when it is safely stopped.',
  },
  {
    id: 'arrange-inspection',
    question: 'How do I arrange an inspection?',
    answer:
      'Send Shaun a WhatsApp message with your vehicle details and the concern you would like checked. He will reply via WhatsApp to discuss the next steps and suitable arrangements.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Vehicle Assistant', href: '#vehicle-assistant' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;
