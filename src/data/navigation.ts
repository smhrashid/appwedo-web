import type { NavLinkItem, NavMenu } from '../types';
import { PRODUCTS } from './products';
import { getIndustryServices, getStudioServices } from './services';

export const NAV_MENUS: NavMenu[] = [
  {
    label: 'Services',
    to: '/service',
    match: ['/service', '/uiux'],
    groups: [
      {
        title: 'Software studio',
        links: getStudioServices().map(({ slug, title }) => ({ title, to: `/service/${slug}` })),
      },
      {
        title: 'Industry platforms',
        links: getIndustryServices().map(({ slug, title }) => ({ title, to: `/service/${slug}` })),
      },
    ],
    footer: { title: 'Compare all services', to: '/service' },
  },
  {
    label: 'Products',
    to: '/product',
    match: ['/product'],
    groups: [
      {
        title: 'Insurance',
        links: [
          { title: 'Insurance Management (IMP)', to: '/product/insurance-management-platform' },
          { title: 'IMP Mobile App', to: '/product/imp-mobile-app' },
          { title: 'Premium Calculator', to: '/product/premium-calculator-engine' },
          { title: 'Claims Suite', to: '/product/claims-verification-desk' },
        ],
      },
      {
        title: 'Healthcare',
        links: [
          { title: 'Prescription AI', to: '/product/prescription-ai' },
          { title: 'Telemedicine', to: '/product/telemedicine-platform' },
          { title: 'Hospital ERP', to: '/product/hospital-management-erp' },
          { title: 'Pharmacy Inventory', to: '/product/pharmacy-inventory-system' },
        ],
      },
      {
        title: 'Payments and learning',
        links: [
          { title: 'Payment & MFS Gateways', to: '/product/payment-gateway-hub' },
          { title: 'LockoBell Student Planner', to: '/product/lockobell' },
        ],
      },
    ],
    footer: { title: `See all ${PRODUCTS.length} products`, to: '/product' },
  },
  {
    label: 'Company',
    to: '/about',
    match: ['/about', '/mission', '/team', '/location'],
    groups: [
      {
        links: [
          { title: 'About us', to: '/about', description: 'Our story in Dhaka and Victoria' },
          { title: 'Mission and vision', to: '/mission', description: 'What we work towards' },
          { title: 'Leadership and team', to: '/team', description: 'The people behind the work' },
          { title: 'Offices', to: '/location', description: 'Addresses, hours and maps' },
        ],
      },
    ],
  },
  { label: 'Support', to: '/support', match: ['/support'] },
  { label: 'Contact', to: '/contact', match: ['/contact', '/inquiry'] },
];

export const FOOTER_COLUMNS: Array<{ title: string; links: NavLinkItem[] }> = [
  {
    title: 'Services',
    links: [
      { title: 'Web applications', to: '/service/web-application' },
      { title: 'Mobile apps', to: '/service/mobile-app' },
      { title: 'API integration', to: '/service/api-integration' },
      { title: 'UI/UX design', to: '/uiux' },
      { title: 'All services', to: '/service' },
    ],
  },
  {
    title: 'Products',
    links: [
      { title: 'Insurance platform', to: '/product/insurance-management-platform' },
      { title: 'Prescription AI', to: '/product/prescription-ai' },
      { title: 'Payment gateways', to: '/product/payment-gateway-hub' },
      { title: 'LockoBell', to: '/product/lockobell' },
      { title: 'All products', to: '/product' },
    ],
  },
  {
    title: 'Company',
    links: [
      { title: 'About us', to: '/about' },
      { title: 'Mission and vision', to: '/mission' },
      { title: 'Team', to: '/team' },
      { title: 'Offices', to: '/location' },
      { title: 'Support', to: '/support' },
    ],
  },
];
