export interface ServiceMetric {
  stat: string;
  label: string;
}

export interface ServiceDeliverable {
  title: string;
  desc: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServiceCapability {
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  image: string;
}

export interface ServiceCaseStudy {
  client: string;
  tag: string;
  title: string;
  summary: string;
  stats: { value: string; label: string }[];
  image: string;
  accentColor: string;
}

export interface ServiceTestimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  impact: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface SubServiceItem {
  slug: string;
  categorySlug: string;
  title: string;
  shortLabel: string;
  tagline: string;
  headline: string;
  description: string;
  heroImage: string;
  heroBullets: string[];
  metrics: ServiceMetric[];
  capabilities: ServiceCapability[];
  caseStudy: ServiceCaseStudy;
  testimonial: ServiceTestimonial;
  whoIsThisFor: string[];
  deliverables: ServiceDeliverable[];
  process: ProcessStep[];
  problems: string[];
  solutions: string[];
  techStack: string[];
  whyChoose: string[];
  faqs: ServiceFAQ[];
}

export interface ServiceCategory {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  overviewBody: string;
  heroImage: string;
  accentGradient: string;
  ctaLabel: string;
  metrics: ServiceMetric[];
  highlights: string[];
  services: SubServiceItem[];
}
