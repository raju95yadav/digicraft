export type ProjectCategory =
  | "All"
  | "Fintech"
  | "AI & SaaS"
  | "E-Commerce"
  | "Cloud & DevOps"
  | "EdTech";

export interface ProjectRecord {
  _id?: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  client: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
  imageUrl: string;
  techStack: string[];
  liveUrl: string;
  featured?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Fintech",
  "AI & SaaS",
  "E-Commerce",
  "Cloud & DevOps",
  "EdTech",
];

export const PROJECTS_LIST: ProjectRecord[] = [
  {
    slug: "novaledger-treasury-hub",
    title: "NovaLedger Treasury Hub",
    category: "Fintech",
    client: "Sample Client — Financial Ops",
    year: "2026",
    summary:
      "Real-time multi-currency cashflow dashboard with role-based approvals and automated bank reconciliation.",
    challenge:
      "Finance teams were reconciling multi-entity payouts manually across spreadsheets, causing reporting delays and audit friction.",
    solution:
      "Architected a Next.js and PostgreSQL treasury portal with event-driven ledger ingestion, RBAC approval queues, and instant CSV/PDF audit exports.",
    impact: [
      "Unified 12+ currency accounts in one real-time view",
      "Reduced weekly reconciliation time by over 60% (sample benchmark)",
      "Sub-second ledger search across 1M+ transaction records",
    ],
    imageUrl: "/projects/project-fintech.svg",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Redis"],
    liveUrl: "https://www.digicraft.one",
    featured: true,
  },
  {
    slug: "cortexdesk-ai-copilot",
    title: "CortexDesk AI Copilot",
    category: "AI & SaaS",
    client: "Sample Client — Enterprise SaaS",
    year: "2026",
    summary:
      "Context-aware support and knowledge retrieval engine reducing ticket triage latency across distributed teams.",
    challenge:
      "Support engineers spent significant time searching fragmented docs and past tickets to answer recurring enterprise questions.",
    solution:
      "Built a private RAG pipeline with semantic chunking, citation-backed LLM responses, and a human-in-the-loop review interface.",
    impact: [
      "Grounded answers with inline source citations",
      "Automated first-draft responses for common technical inquiries",
      "Full token cost and latency observability dashboard",
    ],
    imageUrl: "/projects/project-ai.svg",
    techStack: ["React", "Node.js", "Gemini API", "Vector DB", "Framer Motion"],
    liveUrl: "https://www.digicraft.one",
    featured: true,
  },
  {
    slug: "verve-headless-commerce",
    title: "Verve Headless Commerce",
    category: "E-Commerce",
    client: "Sample Client — Retail Brand",
    year: "2025",
    summary:
      "Global storefront architecture with edge-cached product catalogs, instant search, and custom checkout flows.",
    challenge:
      "Monolithic storefront templates slowed mobile page loads and limited custom bundling promotions.",
    solution:
      "Migrated to a headless Next.js storefront with Cloudinary media optimization, Redis inventory locks, and Stripe multi-currency checkout.",
    impact: [
      "95+ mobile Lighthouse performance score",
      "Instant faceted search and variant switching",
      "Automated order webhooks to warehouse ERP",
    ],
    imageUrl: "/projects/project-commerce.svg",
    techStack: ["Next.js", "Stripe", "Cloudinary", "MongoDB", "Redis"],
    liveUrl: "https://www.digicraft.one",
    featured: true,
  },
  {
    slug: "stratos-cloud-mesh",
    title: "Stratos Cloud Control Plane",
    category: "Cloud & DevOps",
    client: "Sample Client — Infrastructure Team",
    year: "2025",
    summary:
      "Multi-region deployment orchestrator and service health console for containerized microservices.",
    challenge:
      "Engineering pods lacked a unified view of staging previews, container rollouts, and environment secrets.",
    solution:
      "Engineered a centralized DevOps portal integrating GitHub Actions, Docker registries, and OpenTelemetry trace streams.",
    impact: [
      "One-click preview environments per pull request",
      "Centralized audit logs for production rollouts",
      "Automated rollback triggers on p95 latency spikes",
    ],
    imageUrl: "/projects/project-cloud.svg",
    techStack: ["Docker", "AWS", "GitHub Actions", "TypeScript", "OpenTelemetry"],
    liveUrl: "https://www.digicraft.one",
  },
  {
    slug: "lumina-cohort-lms",
    title: "Lumina Cohort Academy LMS",
    category: "EdTech",
    client: "Sample Client — Online Academy",
    year: "2025",
    summary:
      "Interactive learning management system with adaptive video lessons, live cohorts, and automated certification.",
    challenge:
      "Off-the-shelf LMS tools could not support custom coding sandboxes and cohort-based peer reviews.",
    solution:
      "Built a custom LMS with progress tracking, instructor grading dashboards, Stripe subscriptions, and verifiable PDF certificates.",
    impact: [
      "Seamless video streaming and lesson bookmarking",
      "Automated cohort onboarding and milestone reminders",
      "Dedicated instructor analytics portal",
    ],
    imageUrl: "/projects/project-edtech.svg",
    techStack: ["Next.js", "MongoDB", "Stripe", "Tailwind CSS", "Firebase"],
    liveUrl: "https://www.digicraft.one",
  },
  {
    slug: "pulsefit-mobile-companion",
    title: "PulseFit Mobile Companion",
    category: "AI & SaaS",
    client: "Sample Client — Digital Health",
    year: "2024",
    summary:
      "Cross-platform iOS and Android coaching app with offline workout tracking and real-time cloud sync.",
    challenge:
      "Athletes needed reliable session logging in low-connectivity gyms with instant sync once back online.",
    solution:
      "Developed a React Native & Expo application backed by Cloud Firestore offline persistence and push notification reminders.",
    impact: [
      "Offline-first session logging with automatic conflict resolution",
      "60fps animated progress charts and streak tracking",
      "Shared TypeScript validation across mobile and web",
    ],
    imageUrl: "/projects/project-mobile.svg",
    techStack: ["React Native", "Expo", "TypeScript", "Firebase", "Node.js"],
    liveUrl: "https://www.digicraft.one",
  },
];

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return PROJECTS_LIST.find((project) => project.slug === slug);
}
