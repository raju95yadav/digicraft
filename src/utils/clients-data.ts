export interface ClientLogoItem {
  id: string;
  name: string;
  shortCode: string;
  industry: string;
}

export interface ClientProfileItem {
  id: string;
  company: string;
  industry: string;
  location: string;
  engagement: string;
  summary: string;
  outcome: string;
  avatarUrl: string;
}

export interface ClientReviewItem {
  id: string;
  author: string;
  role: string;
  company: string;
  projectType: string;
  rating: number;
  quote: string;
  avatarUrl: string;
}

export const CLIENT_LOGOS: ClientLogoItem[] = [
  { id: "cl-1", name: "FinEdge Labs (Sample)", shortCode: "FE", industry: "Fintech" },
  { id: "cl-2", name: "CloudScale AI (Sample)", shortCode: "CS", industry: "AI & SaaS" },
  { id: "cl-3", name: "Verve Commerce (Sample)", shortCode: "VC", industry: "E-Commerce" },
  { id: "cl-4", name: "Stratos Ops (Sample)", shortCode: "SO", industry: "Cloud Infra" },
  { id: "cl-5", name: "Lumina Academy (Sample)", shortCode: "LA", industry: "EdTech" },
  { id: "cl-6", name: "PulseFit Health (Sample)", shortCode: "PF", industry: "Digital Health" },
];

export const CLIENT_PROFILES: ClientProfileItem[] = [
  {
    id: "cp-1",
    company: "FinEdge Labs (Sample)",
    industry: "Fintech & Treasury",
    location: "San Francisco, US",
    engagement: "Web Platform & API Architecture",
    summary:
      "Partnered on a multi-currency treasury dashboard with automated bank reconciliation and role-based approvals.",
    outcome: "Unified 12+ currency accounts with sub-second ledger search.",
    avatarUrl: "/team/avatar-1.svg",
  },
  {
    id: "cp-2",
    company: "CloudScale AI (Sample)",
    industry: "Enterprise SaaS",
    location: "London, UK",
    engagement: "Applied AI & Design System",
    summary:
      "Built a citation-backed internal knowledge copilot and tokenized React component library for enterprise support teams.",
    outcome: "Streamlined ticket triage with grounded semantic retrieval.",
    avatarUrl: "/team/avatar-2.svg",
  },
  {
    id: "cp-3",
    company: "Verve Commerce (Sample)",
    industry: "Headless Retail",
    location: "Bengaluru, IN",
    engagement: "Next.js Storefront & Checkout",
    summary:
      "Migrated a legacy storefront to an edge-cached headless architecture with instant faceted search.",
    outcome: "Achieved 95+ mobile Lighthouse performance benchmarks.",
    avatarUrl: "/team/avatar-3.svg",
  },
  {
    id: "cp-4",
    company: "Lumina Academy (Sample)",
    industry: "EdTech & LMS",
    location: "Toronto, CA",
    engagement: "Custom Learning Platform",
    summary:
      "Engineered a cohort-based LMS supporting interactive lessons, progress analytics, and automated certification.",
    outcome: "Delivered seamless cohort onboarding and instructor reporting.",
    avatarUrl: "/team/avatar-4.svg",
  },
];

export const CLIENT_REVIEWS: ClientReviewItem[] = [
  {
    id: "cr-1",
    author: "Aarav Mehta",
    role: "VP of Product (Sample)",
    company: "FinEdge Labs",
    projectType: "Web Platform",
    rating: 5,
    quote:
      "Sample review: The engineering discipline and UI polish DigiCraft brought to our platform launch exceeded expectations. Every milestone shipped on schedule.",
    avatarUrl: "/team/avatar-1.svg",
  },
  {
    id: "cr-2",
    author: "Elena Rostova",
    role: "Head of Engineering (Sample)",
    company: "CloudScale AI",
    projectType: "AI & Design System",
    rating: 5,
    quote:
      "Sample review: Their design system and Next.js architecture cut our feature delivery time in half while keeping Lighthouse scores consistently above 95.",
    avatarUrl: "/team/avatar-2.svg",
  },
  {
    id: "cr-3",
    author: "Marcus Chen",
    role: "Founder (Sample)",
    company: "Verve Commerce",
    projectType: "Headless Commerce",
    rating: 5,
    quote:
      "Sample review: From discovery to production deployment, communication was transparent and every technical trade-off was clearly documented.",
    avatarUrl: "/team/avatar-3.svg",
  },
  {
    id: "cr-4",
    author: "Priya Nair",
    role: "Director of Learning (Sample)",
    company: "Lumina Academy",
    projectType: "Custom LMS",
    rating: 5,
    quote:
      "Sample review: DigiCraft turned our complex cohort workflows into an intuitive platform that both instructors and students love using daily.",
    avatarUrl: "/team/avatar-4.svg",
  },
  {
    id: "cr-5",
    author: "Daniel Brooks",
    role: "CTO (Sample)",
    company: "Stratos Ops",
    projectType: "Cloud & DevOps",
    rating: 5,
    quote:
      "Sample review: Their CI/CD automation and observability setup eliminated manual release bottlenecks across our engineering pods.",
    avatarUrl: "/team/avatar-1.svg",
  },
  {
    id: "cr-6",
    author: "Sana Kapoor",
    role: "Product Lead (Sample)",
    company: "PulseFit Health",
    projectType: "Mobile App",
    rating: 5,
    quote:
      "Sample review: Offline-first mobile sync worked reliably from day one, and the shared TypeScript contracts kept web and mobile aligned.",
    avatarUrl: "/team/avatar-2.svg",
  },
];
