export type GalleryCategory =
  | "All"
  | "Pre-Wedding"
  | "Wedding"
  | "Portraits"
  | "Reels";

export interface PhotoAsset {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  location?: string;
}

export interface GalleryItem extends PhotoAsset {
  category: Exclude<GalleryCategory, "All">;
  aspectClass?: string;
}

export interface CollageItem extends PhotoAsset {
  frameStyle: "polaroid" | "linen" | "arch" | "stamp";
  captionLines: string[];
  offsetY?: number;
  rotateDeg?: number;
}

export interface FilmItem {
  id: string;
  title: string;
  couple: string;
  location: string;
  duration: string;
  category: string;
  posterSrc: string;
  posterAlt: string;
  embedType: "youtube" | "instagram" | "placeholder";
  embedUrl: string;
  note: string;
}

export interface LoveStory {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  location: string;
  services: string[];
  coverSrc: string;
  coverAlt: string;
  excerpt: string;
  storyParagraphs: string[];
  poeticQuote: string;
  filmEmbedUrl?: string;
  filmPosterSrc?: string;
  gallery: PhotoAsset[];
}

export interface PackageTier {
  id: string;
  name: string;
  tagline: string;
  startingPrice: string;
  featured?: boolean;
  hours: string;
  editedPhotos: string;
  filmOrReel: string;
  deliveryTime: string;
  highlights: string[];
  addOns: string[];
  whatsappNote: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: "rings" | "tea" | "camera" | "film";
}

export interface TestimonialItem {
  id: string;
  couple: string;
  eventType: string;
  location: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface InstagramTile {
  id: string;
  src: string;
  alt: string;
  caption: string;
  href: string;
}

export interface StatCounter {
  id: string;
  value: number | null;
  placeholderDisplay: string;
  suffix: string;
  label: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    scriptWord: string;
    capsWord: string;
    tagline: string;
    city: string;
    country: string;
    instagramHandle: string;
    instagramUrl: string;
    whatsappNumberRaw: string;
    whatsappDisplay: string;
    email: string;
    logoImageSrc: string;
    useCustomLogoImage: boolean;
    services: string[];
    servicesConfirmNote: string;
  };
  seo: {
    siteUrl: string;
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
  analytics: {
    ga4MeasurementId: string;
    plausibleDomain: string;
  };
  contactForm: {
    provider: "formspree" | "web3forms";
    endpoint: string;
    web3formsAccessKey: string;
    budgetOptions: string[];
    eventTypes: string[];
  };
  hero: {
    eyebrow: string;
    headlineLines: string[];
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    photo: PhotoAsset;
    videoSrc: string;
  };
  marquee: {
    items: string[];
  };
  stats: StatCounter[];
  storyCollage: {
    eyebrow: string;
    heading: string;
    intro: string;
    ctaLabel: string;
    items: CollageItem[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    intro: string;
    categories: GalleryCategory[];
    items: GalleryItem[];
  };
  films: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: FilmItem[];
  };
  loveStories: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: LoveStory[];
  };
  packages: {
    eyebrow: string;
    heading: string;
    intro: string;
    tiers: PackageTier[];
    destinationCard: {
      eyebrow: string;
      title: string;
      description: string;
      inclusions: string[];
      ctaLabel: string;
    };
  };
  process: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: ProcessStep[];
  };
  about: {
    eyebrow: string;
    heading: string;
    name: string;
    role: string;
    portrait: PhotoAsset;
    paragraphs: string[];
    signatureQuote: string;
    experienceNote: string;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    note: string;
    items: TestimonialItem[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    whatsappDefaultPrefill: string;
  };
  instagramStrip: {
    eyebrow: string;
    heading: string;
    handle: string;
    ctaLabel: string;
    tiles: InstagramTile[];
  };
}
