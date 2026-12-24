import type { ServiceItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    slug: 'web-application',
    photo: 'web-development',
    title: 'Web Application',
    category: 'studio',
    short: 'Custom web platforms, portals, ERPs and business apps built for real operations.',
    hero: 'Reliable web systems that scale with your business.',
    description:
      'We design and build web applications that solve operational problems — from client portals and dashboards to ERPs, CRMs and e-commerce. Every project starts with requirements, then moves through design, engineering, testing and long-term maintenance.',
    features: [
      'Business portals, ERPs and CRMs',
      'E-commerce and B2B / B2C applications',
      'Managed hosting and portal operations',
      'Quality-focused delivery and documentation',
    ],
  },
  {
    slug: 'mobile-app',
    photo: 'mobile-app',
    title: 'Mobile Apps',
    category: 'studio',
    short: 'Bespoke iOS and Android apps with smooth, powerful day-to-day functionality.',
    hero: 'Native-feeling mobile products your customers actually use.',
    description:
      'A purpose-built mobile application should feel fast, clear and dependable. We plan UX, build the app, connect it to your APIs, and stay on as a long-term development partner.',
    features: [
      'iOS and Android application development',
      'Offline-friendly and API-connected experiences',
      'App store readiness and iterative releases',
      'Ongoing feature work and technical support',
    ],
  },
  {
    slug: 'api-integration',
    photo: 'network-api',
    title: 'API Design & Integration',
    category: 'studio',
    short: 'RESTful APIs and microservice integrations that make websites and apps faster and more reliable.',
    hero: 'Clean APIs that connect your products, partners and data.',
    description:
      'We design, integrate and maintain APIs so your web and mobile products can share data safely. Microservices give you flexibility, reliability and speed as the product grows.',
    features: [
      'RESTful API design and Open API documentation',
      'Third-party and payment gateway integration',
      'Microservice architecture and versioning',
      'Performance, security and monitoring',
    ],
  },
  {
    slug: 'technical-support',
    photo: 'support-team',
    title: 'Technical Support',
    category: 'studio',
    short: 'Year-round care for the systems we build — updates, fixes and a team you can call.',
    hero: 'A trusted partner after launch, not only during the build.',
    description:
      'Launch is the start. We provide yearly technical support so your web, app and API stack stays current, secure and available.',
    features: [
      'Priority bug fixes and production support',
      'Updates, patches and compatibility work',
      'Performance reviews and small enhancements',
      'Direct access to the engineers who built it',
    ],
  },
  {
    slug: 'uiux',
    photo: 'wireframes',
    title: 'UI/UX Design',
    category: 'studio',
    short: 'Iterative, collaborative product design that keeps users moving without friction.',
    hero: 'Interfaces people understand without being taught.',
    description:
      'We run a practical UI/UX process, work with your product and engineering teams, and improve the experience in short cycles. Great UX is rarely praised — people only notice when something gets in the way.',
    features: [
      'Research, wireframes and interactive prototypes',
      'Design systems and component libraries',
      'Agile design sprints with development teams',
      'Usability reviews and conversion-focused UI',
    ],
  },
  {
    slug: 'cms',
    photo: 'content-editing',
    title: 'CMS & Templates',
    category: 'studio',
    short: 'CMS implementation, plugins, extensions and templates your editors can actually run.',
    hero: 'Content platforms that marketing and operations can own.',
    description:
      'From first install to custom plugins and templates, we implement CMS platforms that match how your team publishes — without locking you into a fragile theme.',
    features: [
      'CMS implementation and migration',
      'Custom plugins and extensions',
      'Template and theme design',
      'Editor training and handover',
    ],
  },
  {
    slug: 'insurance-management',
    photo: 'insurance-advice',
    title: 'Insurance Management Platforms',
    category: 'industry',
    short: 'End-to-end digital platforms for health, life, and inclusive micro-insurance operations.',
    hero: 'Unified insurance portals, member enrolments, and shared policy records.',
    description:
      'We engineer multi-role insurance management platforms that connect insurers, employer organizations, operations staff, healthcare providers, and policyholders on a single shared database. From group enrolment and package blueprints to automated policy numbering and mobile self-service, every workflow stays traceable and fast.',
    features: [
      'Multi-role portals for insurers, employer organizations, staff, and policyholders',
      'Member enrolment, benefit packages, and automated policy ID sequences',
      'Shared member & family policy records across web and mobile apps',
      'Cashless and reimbursement claim workflows with transparent audit ledgers',
    ],
  },
  {
    slug: 'claims-automation',
    photo: 'claims-paperwork',
    title: 'Claims & Prescription AI',
    category: 'industry',
    short: 'Structured claim adjudication workflows paired with AI-powered prescription digitization.',
    hero: 'Faster, catalog-verified claims from handwritten prescription to payout.',
    description:
      'Our claims automation and Prescription AI systems turn messy clinical paperwork into structured, reviewable evidence. Operators can scan physical or handwritten prescriptions into catalog-checked medicine lists, enforce eligibility and benefit-cap rules automatically, and move cashless or reimbursement claims smoothly from intake to payout.',
    features: [
      'Prescription AI converting photos of handwritten prescriptions into catalog-checked medicines',
      'Automated eligibility, benefit-cap, and exclusion rule verification',
      'Multi-stage claim verification, review queues, and payout tracking',
      'QR-code member verification at clinics, hospitals, and pharmacies',
    ],
  },
  {
    slug: 'digital-health',
    photo: 'video-consultation',
    title: 'Telemedicine & Digital Health',
    category: 'industry',
    short: 'Connected virtual care platforms uniting patients, doctors, pharmacies, and health plans.',
    hero: 'Virtual consultations, e-prescriptions, and shared care records in one place.',
    description:
      'We build digital health ecosystems that make quality care reachable across web and mobile. Patients can book video or audio consultations, message clinicians securely, receive structured e-prescriptions, and manage individual or family health membership tiers backed by unified medical histories.',
    features: [
      'HD video/audio consultations, secure chat, and digital e-prescriptions',
      'Electronic Medical Records (EMR) and continuous patient care histories',
      'Remote patient monitoring and follow-up care coordination',
      'Individual and family health membership tiers with priority support',
    ],
  },
  {
    slug: 'hospital-pharmacy-erp',
    photo: 'hospital-corridor',
    title: 'Hospital, Diagnostic & Pharmacy ERP',
    category: 'industry',
    short: 'Integrated operational software for hospitals, clinics, diagnostic labs, and pharmacy chains.',
    hero: 'Connect OPD/IPD care, diagnostics, pharmacy stock, and insurer eligibility.',
    description:
      'We deliver modular ERP platforms built specifically for healthcare facilities and pharmacy networks. Connect outpatient visits, inpatient bed management, lab reporting, medicine inventory with batch and expiry controls, and direct insurance eligibility checks in one streamlined system.',
    features: [
      'Outpatient (OPD), Inpatient (IPD), bed allocation, and clinical documentation',
      'Diagnostic & Laboratory Information Systems (LIS) with digital reporting',
      'Pharmacy inventory, batch/expiry alerts, and supplier management',
      'Healthcare provider directory with direct insurance eligibility and billing links',
    ],
  },
];

export function findServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getStudioServices(): ServiceItem[] {
  return SERVICES.filter((service) => service.category === 'studio');
}

export function getIndustryServices(): ServiceItem[] {
  return SERVICES.filter((service) => service.category === 'industry');
}
