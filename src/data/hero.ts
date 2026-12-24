import type { HeroSlide } from '../types';
import { COMPANY } from './company';

export const HERO_SLIDES: HeroSlide[] = [
  {
    color: 'green',
    title: COMPANY.tagline,
    lead: 'A software company committed to solving business problems across web, mobile and APIs, from first sketch to long-term support.',
    primary: { title: 'Get a quote', to: '/inquiry' },
    secondary: { title: 'See our products', to: '/product' },
    mainPhoto: 'hero-developers',
    sidePhoto: 'mobile-app',
  },
  {
    color: 'orange',
    title: 'Bespoke apps with real power',
    lead: 'We build mobile products with smooth, dependable functionality, then stay on as your technical partner.',
    primary: { title: 'Explore mobile', to: '/service/mobile-app' },
    secondary: { title: 'Talk to us', to: '/contact' },
    mainPhoto: 'app-analytics',
    sidePhoto: 'phone-in-hands',
  },
  {
    color: 'blue',
    title: 'APIs that keep products moving',
    lead: 'RESTful APIs and microservice integrations that make websites and apps faster, more flexible and easier to grow.',
    primary: { title: 'Explore APIs', to: '/service/api-integration' },
    secondary: { title: 'Get a quote', to: '/inquiry' },
    mainPhoto: 'web-development',
    sidePhoto: 'network-api',
  },
  {
    color: 'yellow',
    title: 'Platforms for health and insurance',
    lead: 'Micro-insurance administration, claims with Prescription AI, telemedicine, and hospital or pharmacy operations.',
    primary: { title: 'Explore platforms', to: '/service/insurance-management' },
    secondary: { title: 'Get a quote', to: '/inquiry' },
    mainPhoto: 'video-consultation',
    sidePhoto: 'claims-paperwork',
  },
  {
    color: 'teal',
    title: 'Payments by mobile, bank and card',
    lead: 'One set of APIs for bKash, Nagad, bank channels and card gateways, across web, iOS and Android.',
    primary: { title: 'Explore payments', to: '/product/payment-gateway-hub' },
    secondary: { title: 'Get a quote', to: '/inquiry' },
    mainPhoto: 'card-payment',
    sidePhoto: 'analytics-laptop',
  },
];
