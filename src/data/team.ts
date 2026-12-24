import type { TeamMember } from '../types';

function entry(
  slug: string,
  name: string,
  role: string,
  designation: string,
  image: string
): TeamMember {
  return {
    slug,
    name,
    role,
    designation,
    image,
    bio: `${name} is ${designation} at Appwedo.`,
    education: [],
    expertise: [],
    experience: [],
    services: [],
    certificates: [],
  };
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: 'sm-harun-or-rashid',
    name: 'S. M. Harun-Or-Rashid',
    role: 'Lead Director & CTO',
    designation: 'Lead Director, Chief Architect & Chief Technology Officer',
    image: 'asset/img/team/team-2.webp',
    isLead: true,
    tagline:
      'Chief technical brain behind Appwedo’s web, mobile, FinTech API, actuarial, and digital health platforms.',
    location: 'Dhaka, Bangladesh',
    experienceYears: '20+ Years in IT & Software Architecture',
    githubUrl: 'https://github.com/smhrashid',
    bio: 'S. M. Harun-Or-Rashid leads Appwedo’s technology vision, product architecture, and engineering teams as Lead Director & CTO. With over two decades in Information Technology — spanning 10 years in enterprise network administration and 10+ years architecting full-stack software and RESTful APIs — he has delivered mission-critical banking, MFS payment gateway, actuarial, and life insurance systems across Bangladesh. Holding a Master’s in Actuarial Science from the University of Dhaka and an MSc in Telecommunication & Computer Networking from London South Bank University (UK), he bridges deep domain mathematics with resilient, production-grade software.',
    education: [
      "Master's in Actuarial Science — University of Dhaka (2019)",
      'MSc in Telecommunication and Computer Networking — London South Bank University, UK (2007)',
      'BSc in Computer Science and Engineering (2000)',
    ],
    certificates: [
      'Professional Training in Computer Network Administration and Technical Management — Bangladesh Computer Council',
    ],
    expertise: [
      'Full-Stack RESTful API Architecture & Microservices',
      'MFS, Agent Banking & Card Payment Gateways (bKash, Nagad, DBBL, Bank Asia, MTBL, ShurjoPay, Visa, MasterCard, Amex, UnionPay, Q-Cash, Nexus Pay)',
      'Actuarial & Life Insurance Management Systems (IMP, Premium Calculators, Claims Automation)',
      'PHP (CodeIgniter, Laravel, Custom MVC), React, React Native, Flutter, Java Spring Boot, ASP.NET',
      'Enterprise Databases & Infrastructure (Oracle, MySQL, Linux, VMware)',
    ],
    experience: [
      'Lead Director, Chief Architect & CTO at Appwedo — directing product strategy, system architecture, and engineering delivery across web, mobile, FinTech, and HealthTech.',
      '10+ years architecting production RESTful APIs, policy administration platforms, and multi-bank/MFS premium collection integrations for major private-sector life insurance organizations in Bangladesh.',
      '10 years in enterprise computer network administration, telecommunications infrastructure, and technical team leadership since 1999.',
    ],
    services: [
      'Enterprise System & API Architecture',
      'FinTech & Payment Gateway Integration',
      'InsurTech, Actuarial & Digital Health Platforms',
      'Technical Leadership, Mentoring & Consulting',
    ],
    productSlugs: [
      'insurance-management-platform',
      'imp-mobile-app',
      'lockobell',
      'payment-gateway-hub',
      'premium-calculator-engine',
      'policy-business-analytics',
      'prescription-ai',
      'lightweight-php-mvc',
    ],
    repositories: [
      {
        name: 'DBBLAPI',
        label: 'DBBL Payment API',
        language: 'PHP · CodeIgniter',
        summary: 'RESTful API integration for Dutch-Bangla Bank payment and premium collection.',
        url: 'https://github.com/smhrashid/DBBLAPI',
      },
      {
        name: 'nagad',
        label: 'Nagad MFS Integration',
        language: 'PHP · CodeIgniter',
        summary: 'Mobile financial service payment gateway connector for digital collections.',
        url: 'https://github.com/smhrashid/nagad',
      },
      {
        name: 'shurjopay',
        label: 'ShurjoPay Gateway',
        language: 'PHP · CodeIgniter',
        summary: 'Multi-channel online payment gateway integration supporting cards and MFS.',
        url: 'https://github.com/smhrashid/shurjopay',
      },
      {
        name: 'mtbl',
        label: 'MTBL Banking API',
        language: 'PHP · CodeIgniter',
        summary: 'Bank collection API service built with CodeIgniter for enterprise billing.',
        url: 'https://github.com/smhrashid/mtbl',
      },
      {
        name: 'BAL',
        label: 'Bank Asia Agent Banking',
        language: 'PHP · CodeIgniter',
        summary: 'Agent banking API integration enabling wide-reach digital premium payments.',
        url: 'https://github.com/smhrashid/BAL',
      },
      {
        name: 'premcal',
        label: 'Actuarial Premium Calculator',
        language: 'HTML · JavaScript',
        summary: 'Interactive life insurance premium quote calculator with term and rider logic.',
        url: 'https://github.com/smhrashid/premcal',
      },
      {
        name: 'business_app',
        label: 'Policy & Field Operations App',
        language: 'PHP · JavaScript',
        summary: 'Field staff business summaries, divisional tracking, and mobile policyholder lookup.',
        url: 'https://github.com/smhrashid/business_app',
      },
      {
        name: 'dashboard',
        label: 'Executive Operations Dashboard',
        language: 'PHP · JavaScript',
        summary: 'Operational reporting portal integrated with banking and collection modules.',
        url: 'https://github.com/smhrashid/dashboard',
      },
      {
        name: 'gpin',
        label: 'Group Policy API',
        language: 'PHP · JSON',
        summary: 'Structured REST endpoint and data schema for group policy verification.',
        url: 'https://github.com/smhrashid/gpin',
      },
      {
        name: 'nli',
        label: 'Life Policy Software',
        language: 'PHP · CodeIgniter',
        summary: 'Modular web application supporting life insurance policy administration.',
        url: 'https://github.com/smhrashid/nli',
      },
      {
        name: 'myMVC',
        label: 'Lightweight PHP MVC',
        language: 'PHP',
        summary: 'Zero-dependency Model-View-Controller PHP framework for maintainable web apps.',
        url: 'https://github.com/smhrashid/myMVC',
      },
      {
        name: 'softlight-app',
        label: 'React Web Application',
        language: 'JavaScript · React',
        summary: 'Responsive React frontend starter styled with modern component architecture.',
        url: 'https://github.com/smhrashid/softlight-app',
      },
    ],
  },
  entry(
    'mohammad-mizanur-rahman',
    'Mohammad Mizanur Rahman',
    'CEO',
    'Chief Executive Officer',
    'asset/img/team/team-1.webp'
  ),
  entry(
    'mahabub-sabbir-hasan',
    'Mahabub Sabbir Hasan',
    'CMO',
    'Chief Marketing Officer',
    'asset/img/team/team-3.webp'
  ),
  entry(
    'km-jiaul-islam-jibon',
    'K M Jiaul Islam Jibon',
    'Full Stack Developer',
    'Full Stack Developer',
    'asset/img/team/team-4.webp'
  ),
  entry(
    'bijoy-k-chowdhury',
    'Bijoy K. Chowdhury',
    'Consultant',
    'Consultant',
    'asset/img/team/team-5.webp'
  ),
  entry(
    'teenat-farzin',
    'Teenat Farzin',
    'Consultant',
    'Consultant',
    'asset/img/team/teenat.webp'
  ),
];

export function getLeadDirector(): TeamMember {
  return TEAM_MEMBERS.find((member) => member.isLead) ?? TEAM_MEMBERS[0];
}

export function findTeamMemberBySlug(slug: string): TeamMember | undefined {
  return TEAM_MEMBERS.find((member) => member.slug === slug);
}

export function getOtherTeamMembers(slug: string): TeamMember[] {
  return TEAM_MEMBERS.filter((member) => member.slug !== slug);
}
