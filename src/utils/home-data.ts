export interface HomeServiceCard {
  id: string;
  title: string;
  description: string;
  startingPrice: string;
  icon: "code" | "cpu" | "cloud" | "palette" | "shield" | "smartphone";
  highlights: string[];
  href: string;
}

export interface TechCategory {
  id: string;
  label: string;
  description: string;
  items: {
    name: string;
    role: string;
    badge: string;
  }[];
}

export interface ShowcaseProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: "Live" | "Beta";
  imageUrl: string;
  metrics: string;
  highlights: string[];
  href: string;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  client: string;
  summary: string;
  imageUrl: string;
  techStack: string[];
  href: string;
}

export interface SampleTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl: string;
  rating: number;
}

export const HOME_SERVICES: HomeServiceCard[] = [
  {
    id: "web-engineering",
    title: "Web & SaaS Engineering",
    description:
      "Production-grade Next.js applications, multi-tenant SaaS platforms, and resilient API architectures built for speed.",
    startingPrice: "$4,500",
    icon: "code",
    highlights: ["Next.js App Router", "Type-safe APIs", "Core Web Vitals"],
    href: "/services#web-engineering",
  },
  {
    id: "ai-systems",
    title: "AI & Intelligent Automation",
    description:
      "Custom LLM agents, retrieval-augmented search, and automated operational workflows tailored to your data.",
    startingPrice: "$6,000",
    icon: "cpu",
    highlights: ["RAG Pipelines", "Agent Workflows", "Eval & Guardrails"],
    href: "/services#ai-systems",
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps Architecture",
    description:
      "Zero-downtime CI/CD pipelines, containerized microservices, and edge-native observability.",
    startingPrice: "$3,500",
    icon: "cloud",
    highlights: ["Docker & K8s", "Edge Caching", "Automated CI/CD"],
    href: "/services#cloud-devops",
  },
  {
    id: "design-systems",
    title: "UI/UX & Design Systems",
    description:
      "High-craft interfaces, component libraries, and interactive motion systems that elevate brand trust.",
    startingPrice: "$3,000",
    icon: "palette",
    highlights: ["Token Architecture", "Accessible UI", "Motion Systems"],
    href: "/services#design-systems",
  },
  {
    id: "mobile-apps",
    title: "Cross-Platform Mobile",
    description:
      "Fluid iOS and Android experiences sharing unified business logic and real-time cloud sync.",
    startingPrice: "$5,500",
    icon: "smartphone",
    highlights: ["React Native", "Offline Sync", "Native Modules"],
    href: "/services",
  },
  {
    id: "security-audits",
    title: "Security & Performance Audits",
    description:
      "Deep-dive architecture reviews, database query tuning, and OWASP-aligned hardening.",
    startingPrice: "$2,500",
    icon: "shield",
    highlights: ["Load Testing", "Auth Hardening", "Query Tuning"],
    href: "/services",
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend & Motion",
    description: "Composable, accessible interfaces with sub-second interactivity.",
    items: [
      { name: "Next.js 16", role: "App Router & SSR", badge: "Core" },
      { name: "React 19", role: "Concurrent UI", badge: "Core" },
      { name: "TypeScript", role: "End-to-End Safety", badge: "Strict" },
      { name: "Tailwind CSS v4", role: "Design Tokens", badge: "Styling" },
      { name: "Framer Motion", role: "Physics Motion", badge: "UX" },
      { name: "shadcn/ui", role: "Accessible Primitives", badge: "UI Kit" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    description: "Distributed APIs, real-time streams, and structured persistence.",
    items: [
      { name: "Node.js", role: "API Runtime", badge: "LTS" },
      { name: "MongoDB", role: "Document Store", badge: "NoSQL" },
      { name: "PostgreSQL", role: "Relational Core", badge: "ACID" },
      { name: "Redis", role: "Edge Caching", badge: "Sub-ms" },
      { name: "GraphQL / REST", role: "Typed Contracts", badge: "API" },
      { name: "Prisma / Mongoose", role: "Schema Layer", badge: "ORM" },
    ],
  },
  {
    id: "ai",
    label: "AI & Automation",
    description: "Production LLM orchestration, embeddings, and evaluation.",
    items: [
      { name: "OpenAI & Gemini", role: "Foundation Models", badge: "LLM" },
      { name: "Vector Search", role: "Semantic Retrieval", badge: "RAG" },
      { name: "LangGraph", role: "Stateful Agents", badge: "Agents" },
      { name: "Python FastAPI", role: "ML Microservices", badge: "Compute" },
      { name: "Structured Outputs", role: "Schema Validation", badge: "JSON" },
      { name: "Telemetry", role: "Token & Latency Ops", badge: "Ops" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    description: "Automated delivery pipelines and global edge infrastructure.",
    items: [
      { name: "Vercel", role: "Edge Deployment", badge: "Global" },
      { name: "AWS", role: "Compute & Storage", badge: "Cloud" },
      { name: "Docker", role: "Containerization", badge: "Infra" },
      { name: "GitHub Actions", role: "CI/CD Pipelines", badge: "Auto" },
      { name: "Cloudinary", role: "Media Optimization", badge: "CDN" },
      { name: "OpenTelemetry", role: "Tracing & Logs", badge: "Monitor" },
    ],
  },
];

export const SHOWCASE_PRODUCTS: ShowcaseProduct[] = [
  {
    id: "pixel",
    name: "Pixel",
    tagline: "Visual Design-to-Code & Asset Studio",
    description:
      "A streamlined creative-engineering workspace that bridges design tokens, responsive component previews, and automated asset optimization.",
    status: "Live",
    imageUrl: "/products/pixel.svg",
    metrics: "Design Token Sync • Instant Previews",
    highlights: [
      "Automated token export for Tailwind & CSS",
      "Interactive responsive viewport testing",
      "Lossless media compression pipeline",
    ],
    href: "/products#digiflow",
  },
  {
    id: "excela",
    name: "Excela",
    tagline: "Intelligent Data & Spreadsheet Automation",
    description:
      "Transform raw operational spreadsheets into live, validated APIs, automated reports, and AI-assisted business dashboards.",
    status: "Beta",
    imageUrl: "/products/excela.svg",
    metrics: "Schema Validation • Real-Time Sync",
    highlights: [
      "Natural-language formula & query builder",
      "One-click CSV/XLSX to JSON API endpoints",
      "Role-based audit trails and webhooks",
    ],
    href: "/products#craftai",
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "nova-ledger",
    title: "NovaLedger Treasury Hub",
    category: "Fintech Platform",
    client: "Sample Client — Financial Ops",
    summary:
      "Real-time multi-currency cashflow dashboard with role-based approvals and automated reconciliation.",
    imageUrl: "/projects/project-fintech.svg",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    href: "/projects",
  },
  {
    id: "cortex-desk",
    title: "CortexDesk AI Copilot",
    category: "AI Workspace",
    client: "Sample Client — Enterprise SaaS",
    summary:
      "Context-aware support and knowledge retrieval engine reducing ticket triage latency across distributed teams.",
    imageUrl: "/projects/project-ai.svg",
    techStack: ["React", "Node.js", "Vector DB", "Framer Motion"],
    href: "/projects",
  },
  {
    id: "verve-commerce",
    title: "Verve Headless Commerce",
    category: "E-Commerce",
    client: "Sample Client — Retail Brand",
    summary:
      "Global storefront architecture with edge-cached product catalogs, instant search, and custom checkout flows.",
    imageUrl: "/projects/project-commerce.svg",
    techStack: ["Next.js", "Stripe", "Cloudinary", "MongoDB"],
    href: "/projects",
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: "t-1",
    quote:
      "Sample review: The engineering discipline and UI polish DigiCraft brought to our platform launch exceeded expectations. Every milestone shipped on schedule.",
    author: "Aarav Mehta",
    role: "VP of Product (Sample)",
    company: "FinEdge Labs",
    avatarUrl: "/team/avatar-1.svg",
    rating: 5,
  },
  {
    id: "t-2",
    quote:
      "Sample review: Their design system and Next.js architecture cut our feature delivery time in half while keeping Lighthouse scores consistently above 95.",
    author: "Elena Rostova",
    role: "Head of Engineering (Sample)",
    company: "CloudScale AI",
    avatarUrl: "/team/avatar-2.svg",
    rating: 5,
  },
  {
    id: "t-3",
    quote:
      "Sample review: From discovery to production deployment, communication was transparent and every technical trade-off was clearly documented.",
    author: "Marcus Chen",
    role: "Founder (Sample)",
    company: "Verve Commerce",
    avatarUrl: "/team/avatar-3.svg",
    rating: 5,
  },
];
