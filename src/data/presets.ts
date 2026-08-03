import { ProjectRequirements } from '../types';

export interface ArchitecturePreset {
  id: string;
  name: string;
  subtitle: string;
  domain: string;
  iconName: string;
  requirements: Partial<ProjectRequirements>;
}

export const ARCHITECTURE_PRESETS: ArchitecturePreset[] = [
  {
    id: 'ecommerce-global',
    name: 'Global E-Commerce Platform',
    subtitle: 'High scale multi-region shopping platform with payment & order queue',
    domain: 'E-Commerce',
    iconName: 'ShoppingBag',
    requirements: {
      title: 'Global Retail Cloud',
      description: 'A multi-vendor e-commerce platform supporting product catalog search, shopping carts, instant flash sales, inventory management, multi-currency payment checkout, and order fulfillment notifications.',
      domain: 'E-Commerce',
      targetAudience: 'Global B2C consumers and B2B merchant sellers',
      expectedUsers: '50k - 500k DAU',
      teamSize: 'Growing Team (6-15)',
      teamExperience: 'Mixed Junior & Senior',
      budget: 'Growth Scale ($1k - $5k/mo)',
      deadline: '3 Months Release',
      compliance: ['PCI-DSS', 'GDPR'],
      requiredFeatures: [
        'User Authentication & Roles',
        'Payment Processing',
        'Search & Indexing',
        'Real-time Messaging / WebSockets',
        'Analytics Dashboard',
        'Multi-tenancy'
      ],
      preferredTech: 'React frontend, Python FastAPI microservices, PostgreSQL with Redis caching, Stripe integration',
      performanceGoals: 'Low Latency <100ms globally, 10,000 requests/sec peak flash sale concurrency'
    }
  },
  {
    id: 'fintech-gateway',
    name: 'FinTech Payment Gateway & Wallet',
    subtitle: 'PCI-DSS compliant transaction ledger with real-time fraud detection',
    domain: 'FinTech',
    iconName: 'ShieldCheck',
    requirements: {
      title: 'SecurePay Ledger System',
      description: 'A real-time financial wallet and payment routing gateway with strict double-entry ledger database, sub-100ms fraud detection, webhook callbacks, and encrypted audit trails.',
      domain: 'FinTech',
      targetAudience: 'Banking merchants, mobile wallet app users, financial auditors',
      expectedUsers: '1,000 - 50,000 DAU',
      teamSize: 'Growing Team (6-15)',
      teamExperience: 'Senior Engineers',
      budget: 'Enterprise ($10k+/mo)',
      deadline: '6 Months Production',
      compliance: ['PCI-DSS', 'SOC2', 'ISO27001'],
      requiredFeatures: [
        'User Authentication & Roles',
        'Payment Processing',
        'Analytics Dashboard',
        'Multi-tenancy',
        'AI/LLM Generation'
      ],
      preferredTech: 'PostgreSQL ACID, Go or FastAPI backend, Redis distributed locking, Kafka event queue',
      performanceGoals: 'Zero financial data loss, 99.999% SLA uptime, ACID transaction guarantees'
    }
  },
  {
    id: 'telehealth-ai',
    name: 'HIPAA AI Telehealth Platform',
    subtitle: 'HIPAA compliant patient consultations, video streaming & AI summary',
    domain: 'Healthcare',
    iconName: 'Activity',
    requirements: {
      title: 'CarePulse AI Health Hub',
      description: 'A secure telehealth platform connecting doctors and patients via encrypted video calls, automated medical transcript summaries using Gemini AI, appointment scheduling, and electronic health record (EHR) sync.',
      domain: 'Healthcare',
      targetAudience: 'Doctors, nurses, outpatient clinic patients',
      expectedUsers: '1,000 - 50,000 DAU',
      teamSize: 'Small Team (2-5)',
      teamExperience: 'Mixed Junior & Senior',
      budget: 'Startup Seed ($100 - $500/mo)',
      deadline: '3 Months Release',
      compliance: ['HIPAA', 'GDPR', 'SOC2'],
      requiredFeatures: [
        'User Authentication & Roles',
        'File / Media Streaming',
        'AI/LLM Generation',
        'Real-time Messaging / WebSockets',
        'Search & Indexing'
      ],
      preferredTech: 'React.js, FastAPI Python backend, PostgreSQL, WebRTC for video, Gemini 3.6 Flash for clinical summarization',
      performanceGoals: 'HIPAA end-to-end encrypted storage, sub-second AI summary generation'
    }
  },
  {
    id: 'saas-analytics',
    name: 'B2B Enterprise AI SaaS',
    subtitle: 'Multi-tenant analytics SaaS with customizable dashboards & AI reporting',
    domain: 'SaaS',
    iconName: 'BarChart3',
    requirements: {
      title: 'MetricsPulse AI SaaS',
      description: 'A B2B SaaS platform that ingests customer product telemetry data, provides customizable team dashboards, generates automated weekly executive summaries with Gemini AI, and offers role-based access control (RBAC).',
      domain: 'SaaS',
      targetAudience: 'Enterprise Product Managers, CTOs, Data Analysts',
      expectedUsers: '50k - 500k DAU',
      teamSize: 'Small Team (2-5)',
      teamExperience: 'Senior Engineers',
      budget: 'Growth Scale ($1k - $5k/mo)',
      deadline: '3 Months Release',
      compliance: ['GDPR', 'SOC2'],
      requiredFeatures: [
        'User Authentication & Roles',
        'Analytics Dashboard',
        'Multi-tenancy',
        'AI/LLM Generation',
        'Search & Indexing'
      ],
      preferredTech: 'Next.js/React, FastAPI or Express backend, PostgreSQL + ClickHouse or Redis, OAuth2 / JWT',
      performanceGoals: 'Fast query response (<200ms) on millions of daily telemetry rows'
    }
  },
  {
    id: 'edtech-learning',
    name: 'Interactive EdTech Learning Platform',
    subtitle: 'Adaptive learning platform with automated grading & coding sandbox',
    domain: 'EdTech',
    iconName: 'GraduationCap',
    requirements: {
      title: 'SkillCraft AI Academy',
      description: 'An online learning hub featuring video lessons, interactive coding sandboxes, AI course generation, real-time student Q&A chat, and automated quiz evaluation.',
      domain: 'EdTech',
      targetAudience: 'Students, university professors, bootcamps',
      expectedUsers: '1,000 - 50,000 DAU',
      teamSize: 'Solo Developer (1)',
      teamExperience: 'Mostly Junior/Students',
      budget: 'Bootstrapped ($0 - $50/mo)',
      deadline: '1 Month Hackathon / MVP',
      compliance: ['None'],
      requiredFeatures: [
        'User Authentication & Roles',
        'AI/LLM Generation',
        'File / Media Streaming',
        'Real-time Messaging / WebSockets'
      ],
      preferredTech: 'React, Node.js or Python FastAPI, SQLite/PostgreSQL, Gemini AI',
      performanceGoals: 'Ultra low operational cost, rapid MVP launch within 3 weeks'
    }
  }
];
