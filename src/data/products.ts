import type { ProductCategory, ProductCategoryKey, ProductFamily, ProductItem } from '../types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { key: 'all', label: 'All' },
  { key: 'insurtech', label: 'InsurTech' },
  { key: 'healthtech', label: 'HealthTech' },
  { key: 'fintech', label: 'FinTech & Payments' },
  { key: 'edtech', label: 'EdTech' },
  { key: 'mobile-app', label: 'Mobile' },
  { key: 'api-integration', label: 'API' },
  { key: 'uiux', label: 'UI/UX' },
  { key: 'cms', label: 'CMS' },
];

/** Sections used on the products page when no filter is selected. */
export const PRODUCT_FAMILIES: ProductFamily[] = [
  {
    title: 'Insurance',
    description: 'Policy administration, premium quotes, claims and field operations.',
    categories: ['insurtech'],
  },
  {
    title: 'Healthcare',
    description: 'Virtual care, prescriptions, hospital operations and pharmacy stock.',
    categories: ['healthtech'],
  },
  {
    title: 'Payments and learning',
    description: 'Payment collection for enterprises, and study planning for students.',
    categories: ['fintech', 'edtech'],
  },
  {
    title: 'Mobile and API',
    description: 'Apps, API foundations and developer-ready building blocks.',
    categories: ['mobile-app', 'api-integration'],
  },
  {
    title: 'Design and CMS',
    description: 'Interface design and content platforms your editors can run.',
    categories: ['uiux', 'cms'],
  },
];

export function isProductCategoryKey(value: string | null): value is ProductCategoryKey {
  return PRODUCT_CATEGORIES.some((category) => category.key === value);
}

const CATEGORY_LABEL_MAP: Record<string, string> = {
  fintech: 'FinTech & Payments',
  insurtech: 'InsurTech',
  healthtech: 'HealthTech',
  edtech: 'EdTech',
  'insurance-management': 'InsurTech',
  'claims-automation': 'InsurTech',
  'digital-health': 'HealthTech',
  'hospital-pharmacy-erp': 'HealthTech',
  uiux: 'UI/UX',
  cms: 'CMS',
  'mobile-app': 'Mobile',
  'api-integration': 'API',
};

export function getProductCategoryLabel(categoryOrService: string): string {
  return CATEGORY_LABEL_MAP[categoryOrService] ?? 'Solution';
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'payment-gateway-hub',
    photo: 'card-payment',
    title: 'Multi-Channel Payment & MFS Gateway Suite',
    short: 'Unified RESTful API connectors for mobile financial services, bank channels, and card gateways.',
    description:
      'Production-tested payment collection APIs designed for insurance premiums and enterprise billing — integrating major MFS channels (bKash, Nagad), commercial and agent banking APIs (DBBL, Bank Asia Agent Banking, MTBL, EBL), and card gateways (ShurjoPay, Visa, MasterCard, American Express, UnionPay, Q-Cash, Nexus Pay) across web, iOS, and Android.',
    service: 'api-integration',
    category: 'fintech',
    githubUrl: 'https://github.com/smhrashid',
    techTags: ['PHP', 'CodeIgniter', 'REST API', 'MFS', 'Card Gateways'],
  },
  {
    slug: 'premium-calculator-engine',
    photo: 'calculator',
    title: 'Actuarial Life Premium Calculator',
    short: 'Instant actuarial quote engine for life insurance premiums, terms, and policy riders.',
    description:
      'Built with actuarial-science precision to calculate life insurance premiums, payment modes, riders, and benefit illustrations instantly — giving sales teams and policyholders transparent quotes without manual rate-table lookups.',
    service: 'insurance-management',
    category: 'insurtech',
    githubUrl: 'https://github.com/smhrashid/premcal',
    techTags: ['Actuarial Science', 'JavaScript', 'Web & Mobile'],
  },
  {
    slug: 'policy-business-analytics',
    photo: 'analytics-laptop',
    title: 'Policy & Field Business Operations Portal',
    short: 'Policyholder lookup, mobile policy access, agent summaries, and executive dashboards.',
    description:
      'A full operational suite connecting field agents, divisional managers, and back-office analysts — offering live policyholder info lookup, group policy APIs, staff business summaries, and executive KPI dashboards.',
    service: 'web-application',
    category: 'insurtech',
    githubUrl: 'https://github.com/smhrashid/business_app',
    techTags: ['PHP', 'JavaScript', 'MySQL', 'Oracle', 'Mobile Web'],
  },
  {
    slug: 'insurance-management-platform',
    photo: 'dashboard-user',
    title: 'Insurance Management Platform (IMP)',
    short: 'Multi-role health & life micro-insurance administration across web and mobile.',
    description:
      'A complete insurance operations suite connecting platform administrators, insurers, corporate employers, healthcare providers, and policyholders. Manage member enrolment, bulk imports, benefit packages, policy ID generation, family records, and reporting on one shared platform.',
    service: 'insurance-management',
    category: 'insurtech',
    liveBadge: 'Live portal',
    techTags: ['CodeIgniter 4', 'React', 'REST API', 'MySQL'],
    externalLinks: [
      {
        label: 'Open Live Platform',
        url: 'https://carelinkltd.com/elmp/platform/login',
        kind: 'web',
      },
      {
        label: 'Get Android App',
        url: 'https://play.google.com/store/apps/details?id=com.pragatilife.imp&hl=en',
        kind: 'playstore',
      },
    ],
  },
  {
    slug: 'imp-mobile-app',
    photo: 'phone-in-hands',
    title: 'IMP Mobile App (Android)',
    short:
      'Live Android app for policyholders and beneficiaries to view policies, submit claims, and track status in real time.',
    description:
      'A production Android mobile application built for insurance policyholders and beneficiaries. Users can manage their profiles and beneficiary details, review policy statements, submit eligible health or insurance claims directly from their phone, and monitor real-time claim progress over encrypted connections.',
    service: 'mobile-app',
    category: 'mobile-app',
    liveBadge: 'On Google Play',
    techTags: ['Android', 'Google Play', 'REST API', 'Policy & Claims', 'Encrypted'],
    externalLinks: [
      {
        label: 'Get it on Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.pragatilife.imp&hl=en',
        kind: 'playstore',
      },
      {
        label: 'Open Web Platform',
        url: 'https://carelinkltd.com/elmp/platform/login',
        kind: 'web',
      },
    ],
  },
  {
    slug: 'lockobell',
    photo: 'student-writing',
    title: 'LockoBell: Smart EdTech & Student Planner',
    short:
      'Calm, active-recall EdTech platform and student planner for Bangladesh NCTB, Cambridge, Edexcel, admission, and university learners.',
    description:
      'LockoBell is an installable Progressive Web App (PWA) designed for distraction-free active-recall learning across Bangladesh NCTB, Cambridge, Edexcel, university admission, and higher-education curricula. It combines a structured Student Planner, curriculum-aligned study flows, and responsive web-app performance.',
    service: 'web-application',
    category: 'edtech',
    liveBadge: 'In preview',
    techTags: ['EdTech', 'React', 'TypeScript', 'PWA', 'Student Planner', 'Active Recall'],
    externalLinks: [
      {
        label: 'Open Student Planner',
        url: 'http://localhost:5173/student/planner',
        kind: 'demo',
      },
    ],
  },
  {
    slug: 'claims-verification-desk',
    photo: 'signing-form',
    title: 'Claims Workflow & Verification Suite',
    short: 'Cashless and reimbursement claim processing with rule checks and audit trails.',
    description:
      'Streamline every stage of health and life claims — from intake and document validation to eligibility checks, benefit-cap calculations, multi-step approval queues, and payout tracking with a transparent claims ledger.',
    service: 'claims-automation',
    category: 'insurtech',
  },
  {
    slug: 'prescription-ai',
    photo: 'doctor-prescription',
    title: 'Prescription AI Engine',
    short: 'Turn photos of handwritten prescriptions into structured, catalog-checked medicine lists.',
    description:
      'An AI-assisted digitization tool built for clinics, pharmacies, and claims teams. Upload a photo of a handwritten or printed prescription to extract medicines, match against a verified drug catalog, review confidence flags, and attach structured evidence directly to claims or EMR records.',
    service: 'claims-automation',
    category: 'healthtech',
    techTags: ['Python', 'OCR / AI', 'Drug Catalog', 'REST API'],
  },
  {
    slug: 'telemedicine-platform',
    photo: 'doctor-video-call',
    title: 'Telemedicine & Virtual Care Suite',
    short: 'HD video/audio consultations, e-prescriptions, EMR, and membership care plans.',
    description:
      'Deliver modern remote healthcare through a unified web and mobile suite featuring HD video and audio consultations, secure patient-doctor chat, digital e-prescriptions, Electronic Medical Records (EMR), remote monitoring, and individual or family health membership tiers.',
    service: 'digital-health',
    category: 'healthtech',
  },
  {
    slug: 'hospital-management-erp',
    photo: 'nurse-stethoscope',
    title: 'Hospital & Diagnostic ERP',
    short: 'Unified OPD/IPD care, bed management, lab reporting, and provider billing.',
    description:
      'An integrated platform for hospitals, clinics, and diagnostic centers covering outpatient and inpatient workflows, bed allocation, clinical documentation, Laboratory Information System (LIS) reporting, and direct insurance eligibility verification at the point of care.',
    service: 'hospital-pharmacy-erp',
    category: 'healthtech',
  },
  {
    slug: 'pharmacy-inventory-system',
    photo: 'pharmacist',
    title: 'Pharmacy & Medicine Inventory Suite',
    short: 'Batch tracking, expiry alerts, supplier workflows, and linked e-prescriptions.',
    description:
      'Keep retail and hospital pharmacies synchronized with real-time medicine stock tracking, automated batch and expiry alerts, supplier procurement workflows, and direct linking to telemedicine e-prescriptions and insurance claim verification.',
    service: 'hospital-pharmacy-erp',
    category: 'healthtech',
  },
  {
    slug: 'lightweight-php-mvc',
    photo: 'source-code',
    title: 'Appwedo Core MVC & React Starter',
    short: 'Clean, dependency-free PHP MVC architecture paired with modern React frontends.',
    description:
      'A lightweight Model-View-Controller foundation and React web starter designed for fast shared-hosting or cloud deployments, predictable routing, clean separation of business logic, and long-term maintainability.',
    service: 'web-application',
    category: 'api-integration',
    githubUrl: 'https://github.com/smhrashid/myMVC',
    techTags: ['PHP MVC', 'React', 'TypeScript', 'REST API'],
  },
  {
    slug: 'uiux-design',
    photo: 'sketching-interface',
    title: 'UI/UX Design',
    short: 'Collaborative product design that keeps users moving.',
    description:
      'We provide a full UI/UX web design process, work with your development team, and take an agile approach to improvements. The work is iterative, interactive and collaborative.',
    service: 'uiux',
    category: 'uiux',
  },
  {
    slug: 'cms-implementation',
    photo: 'typing-laptop',
    title: 'CMS Implementation',
    short: 'Install, configure and hand over a CMS your team can run.',
    description:
      'We implement content platforms that match how you publish — including migration, roles, and editor-friendly workflows.',
    service: 'cms',
    category: 'cms',
  },
  {
    slug: 'cms-plugins',
    photo: 'code-editor',
    title: 'CMS Plugins Design',
    short: 'Custom plugins that extend your CMS without fighting the core.',
    description:
      'Purpose-built plugins for the features your business actually needs, designed to stay maintainable across upgrades.',
    service: 'cms',
    category: 'cms',
  },
  {
    slug: 'cms-extensions',
    photo: 'pair-programming',
    title: 'CMS Extensions Design',
    short: 'Extensions that connect your CMS to the rest of the stack.',
    description:
      'We design and build CMS extensions for payments, APIs, search, and internal tools so content is not an island.',
    service: 'cms',
    category: 'cms',
  },
  {
    slug: 'cms-templates',
    photo: 'colour-wireframes',
    title: 'CMS Template Design',
    short: 'Templates that look like your brand and stay easy to edit.',
    description:
      'Custom templates and themes with clean markup, responsive layouts, and clear content regions for editors.',
    service: 'cms',
    category: 'cms',
  },
  {
    slug: 'mobile-app-development',
    photo: 'app-analytics',
    title: 'Mobile App Development',
    short: 'Bespoke mobile applications with smooth, powerful functionality.',
    description:
      'We build mobile applications around your users’ real tasks, then connect them to APIs and keep shipping improvements.',
    service: 'mobile-app',
    category: 'mobile-app',
  },
  {
    slug: 'open-app',
    photo: 'responsive-app',
    title: 'Open App',
    short: 'Extensible app architectures that other teams can build on.',
    description:
      'Open, documented application layers so partners and internal teams can extend the product without a rewrite.',
    service: 'mobile-app',
    category: 'mobile-app',
  },
  {
    slug: 'restful-api',
    photo: 'server-cables',
    title: 'RESTful API Design',
    short: 'Clear, versioned APIs for web, mobile and partners.',
    description:
      'We design REST APIs with consistent resources, auth, and error handling so clients stay simple and integrations stay stable.',
    service: 'api-integration',
    category: 'api-integration',
  },
  {
    slug: 'open-api',
    photo: 'whiteboard-diagram',
    title: 'Open API',
    short: 'Documented public APIs your partners can adopt quickly.',
    description:
      'Open API specifications, developer-friendly docs, and integration support so others can plug into your platform.',
    service: 'api-integration',
    category: 'api-integration',
  },
];

export function findProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

/** Up to three similar products: same service first, then same category. */
export function getSimilarProducts(product: ProductItem): ProductItem[] {
  const others = PRODUCTS.filter((item) => item.slug !== product.slug);
  const sameService = others.filter((item) => item.service === product.service);
  const sameCategory = others.filter(
    (item) => item.service !== product.service && item.category === product.category
  );
  return [...sameService, ...sameCategory].slice(0, 3);
}

export function getRelatedProducts(serviceSlug: string): ProductItem[] {
  const matched = PRODUCTS.filter((product) => product.service === serviceSlug);
  return matched.length > 0 ? matched : PRODUCTS.slice(0, 3);
}
