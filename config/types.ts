export type Service = {
  id: string;
  number: string;
  icon: string;
  name: string;
  shortDescription: string;
  description: string;
  features: readonly string[];
  category: string;
  featured?: boolean;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SiteConfig = {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  logo: string;
  ogImage: string;
  colors: {
    navy: string;
    gold: string;
    paper: string;
    cream: string;
  };
  navigation: readonly { label: string; href: string }[];
  sections: {
    manifesto: { lead: string; emphasis: string; strapline: string };
    benefits: { index: string; eyebrow: string; title: string; description: string; before: string; after: string };
    services: { index: string; eyebrow: string; title: string; description: string };
    process: { index: string; eyebrow: string; title: string; description: string; timing: string; timingNote: string };
    testimonials: { index: string; eyebrow: string; title: string; description: string };
    faq: { index: string; eyebrow: string; title: string; description: string };
    report: { eyebrow: string; title: string; description: string; button: string };
    contactForm: { eyebrow: string; title: string; button: string; privacyNote: string; successTitle: string; successText: string };
    footer: { subtitle: string };
  };
  hero: {
    eyebrow: string;
    title: string;
    highlightedTitle: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    stats: readonly { value: string; label: string }[];
  };
  benefits: readonly { number: string; title: string; description: string; icon: string }[];
  categories: readonly string[];
  services: readonly Service[];
  about: {
    eyebrow: string;
    title: string;
    description: string;
    mission: string;
    vision: string;
    values: readonly string[];
  };
  process: readonly { number: string; title: string; description: string }[];
  testimonials: readonly Testimonial[];
  faq: readonly FaqItem[];
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    whatsapp: string;
    whatsappMessage: string;
    instagram: string;
    email: string;
    address: string;
    schedule: string;
  };
  social: { linkedin: string; instagram: string; youtube: string };
  legal: {
    companyType: string;
    regulation: string;
    capital: string;
    duration: string;
    disclaimer: string;
  };
};
