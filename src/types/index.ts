import type { PhotoKey } from '../data/photos';

export interface Office {
  label: string;
  city: string;
  photo: PhotoKey;
  address: string;
}

export interface CompanyConfig {
  name: string;
  legalName: string;
  tagline: string;
  email: string;
  phone: string;
  phoneHref: string;
  hours: string;
  offices: Office[];
}

export interface ServiceItem {
  slug: string;
  title: string;
  category: 'studio' | 'industry';
  photo: PhotoKey;
  short: string;
  hero: string;
  description: string;
  features: string[];
}

export interface ProductExternalLink {
  label: string;
  url: string;
  kind: 'web' | 'playstore' | 'demo';
}

export interface ProductItem {
  slug: string;
  photo: PhotoKey;
  title: string;
  short: string;
  description: string;
  service: string;
  category: Exclude<ProductCategoryKey, 'all'>;
  githubUrl?: string;
  techTags?: string[];
  liveBadge?: string;
  externalLinks?: ProductExternalLink[];
}

export interface RepositoryHighlight {
  name: string;
  label: string;
  language: string;
  summary: string;
  url: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  designation: string;
  image: string;
  bio: string;
  education: string[];
  expertise: string[];
  experience: string[];
  services: string[];
  certificates: string[];
  isLead?: boolean;
  tagline?: string;
  githubUrl?: string;
  location?: string;
  experienceYears?: string;
  repositories?: RepositoryHighlight[];
  productSlugs?: string[];
}

/** Colours of a hero message, defined in app.css as .hero-<name>. */
export type HeroColor = 'green' | 'orange' | 'blue' | 'yellow' | 'teal';

export interface HeroSlide {
  color: HeroColor;
  title: string;
  lead: string;
  primary: NavLinkItem;
  secondary: NavLinkItem;
  mainPhoto: PhotoKey;
  sidePhoto: PhotoKey;
}

export interface TechGroup {
  label: string;
  items: string[];
}

export interface DeliveryStep {
  step: string;
  title: string;
  description: string;
}

export interface NavLinkItem {
  title: string;
  to: string;
  description?: string;
}

export interface NavGroup {
  title?: string;
  links: NavLinkItem[];
}

export interface NavMenu {
  label: string;
  to: string;
  /** Path prefixes that mark this menu as the current section. */
  match: string[];
  groups?: NavGroup[];
  footer?: NavLinkItem;
}

export type ProductCategoryKey =
  | 'all'
  | 'insurtech'
  | 'healthtech'
  | 'fintech'
  | 'edtech'
  | 'uiux'
  | 'cms'
  | 'mobile-app'
  | 'api-integration';

export interface ProductCategory {
  key: ProductCategoryKey;
  label: string;
}

export interface ProductFamily {
  title: string;
  description: string;
  categories: ProductCategoryKey[];
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  company_website: string;
}

export type ContactFormField = 'name' | 'phone' | 'email' | 'subject' | 'message';

export type ContactFormErrors = Partial<Record<ContactFormField, string[]>>;

export interface ContactApiResponse {
  ok: boolean;
  message: string;
  errors?: ContactFormErrors;
  csrf_token?: string;
}
