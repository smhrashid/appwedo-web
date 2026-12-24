import type { CompanyConfig, DeliveryStep, FaqItem, TechGroup } from '../types';

export const COMPANY: CompanyConfig = {
  name: 'Appwedo',
  legalName: 'APPWEDO',
  tagline: 'We Create your APPs!',
  email: 'info@appwedo.com',
  phone: '+88 01799 783391',
  phoneHref: '+8801799783391',
  hours: 'Mon–Sat: 9:00 AM – 6:00 PM',
  offices: [
    {
      label: 'Canada',
      city: 'Victoria',
      photo: 'victoria',
      address: 'Unit #201 - 1017 Fort St, Victoria, British Columbia, V8V 3K5, Canada.',
    },
    {
      label: 'Bangladesh',
      city: 'Dhaka',
      photo: 'dhaka',
      address: '104 Lake Circus, Bashiruddin Road, Kalabagan, Dhaka, Bangladesh.',
    },
  ],
};

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    step: '01',
    title: 'Requirements',
    description:
      'We define operational goals, user workflows, and technical scope before writing a single line of code.',
  },
  {
    step: '02',
    title: 'Design & Architecture',
    description:
      'Iterative UI/UX prototyping paired with maintainable web, mobile, and microservice API architecture.',
  },
  {
    step: '03',
    title: 'Engineering & QA',
    description:
      'Focused full-stack implementation with continuous testing, performance reviews, and clear documentation.',
  },
  {
    step: '04',
    title: 'Launch & Support',
    description:
      'Smooth deployment, handover training, and year-round technical care from the team that built your system.',
  },
];

export const TECH_GROUPS: TechGroup[] = [
  { label: 'Backend', items: ['PHP', 'CodeIgniter', 'Laravel', 'Java Spring Boot', 'ASP.NET'] },
  { label: 'Web and mobile', items: ['JavaScript', 'React', 'React Native', 'Flutter', 'iOS', 'Android'] },
  { label: 'Data and infrastructure', items: ['Oracle', 'MySQL', 'Linux', 'VMware', 'Cloud'] },
  { label: 'Integration and AI', items: ['REST API', 'CMS', 'AI / OCR'] },
];

export const CONTACT_SUBJECTS: string[] = [
  'General inquiry',
  'Web application',
  'Mobile APP',
  'API design & integration',
  'Payment gateway & MFS APIs',
  'Insurance management platform',
  'Actuarial premium calculator',
  'Claims & Prescription AI',
  'Telemedicine & digital health',
  'Hospital & pharmacy ERP',
  'EdTech & learning platforms (LockoBell)',
  'UI/UX design',
  'Technical support',
  'Partnership',
];

export const INQUIRY_SUBJECTS: string[] = [
  'Project quote',
  'Payment gateway & MFS APIs',
  'Insurance management platform',
  'Actuarial premium calculator',
  'Claims & Prescription AI',
  'Telemedicine & digital health',
  'Hospital & pharmacy ERP',
  'Web application',
  'Mobile APP',
  'API design & integration',
  'UI/UX design',
  'CMS work',
  'Partnership',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How quickly will I receive a response?',
    answer:
      'We typically respond within one business day. For production incidents on systems we support, call us directly.',
    defaultOpen: true,
  },
  {
    question: 'Can I visit the office without an appointment?',
    answer: 'Yes during office hours. Booking a time first helps us give you undivided attention.',
  },
  {
    question: 'Do you work with teams outside Bangladesh and Canada?',
    answer: 'Yes. We take on work across North America and Europe when the product fit is right.',
  },
];
