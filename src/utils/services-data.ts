export type ServiceIconName =
  | "code"
  | "smartphone"
  | "cpu"
  | "palette"
  | "shopping-bag"
  | "cloud"
  | "git-branch"
  | "megaphone"
  | "layers"
  | "webhook"
  | "graduation-cap";

export type ServiceCategory =
  | "All"
  | "Engineering"
  | "AI & Cloud"
  | "Design & Growth"
  | "Platforms";

export interface ServiceDetail {
  slug: string;
  anchorId?: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  shortDescription: string;
  fullDescription: string;
  startingPrice: string;
  timeline: string;
  icon: ServiceIconName;
  technologies: string[];
  deliverables: string[];
  useCases: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: "shield" | "zap" | "code" | "users";
}

export const SERVICES_HERO_STATS = [
  { value: "11", label: "Core Practices", detail: "End-to-end digital capabilities" },
  { value: "99.9%", label: "Reliability Target", detail: "Production SLA engineering" },
  { value: "2-Week", label: "Sprint Cadence", detail: "Transparent milestone delivery" },
  { value: "100%", label: "Code Ownership", detail: "Full repository & IP handoff" },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "All",
  "Engineering",
  "AI & Cloud",
  "Design & Growth",
  "Platforms",
];

export const SERVICES_LIST: ServiceDetail[] = [
  {
    slug: "web-development",
    anchorId: "web-engineering",
    title: "Web Development",
    category: "Engineering",
    shortDescription:
      "High-performance Next.js web applications, marketing platforms, and enterprise portals engineered for speed and SEO.",
    fullDescription:
      "We architect modern web applications using Next.js App Router, React, and TypeScript. From conversion-focused marketing sites to complex data-intensive portals, every build prioritizes Core Web Vitals, accessibility, and clean modular code.",
    startingPrice: "$4,500",
    timeline: "4–8 Weeks",
    icon: "code",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Vercel"],
    deliverables: [
      "Responsive App Router architecture",
      "SEO metadata, sitemaps & structured data",
      "Reusable component & design token library",
      "Automated CI/CD & production monitoring",
    ],
    useCases: [
      "B2B SaaS marketing & web apps",
      "Customer & partner self-service portals",
      "High-traffic editorial & content platforms",
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    category: "Engineering",
    shortDescription:
      "Fluid cross-platform iOS and Android apps with native-grade performance, offline sync, and real-time APIs.",
    fullDescription:
      "We build cross-platform mobile applications that share business logic cleanly while delivering native gestures, smooth 60fps animations, push notifications, and secure local storage.",
    startingPrice: "$5,500",
    timeline: "6–10 Weeks",
    icon: "smartphone",
    technologies: ["React Native", "Expo", "TypeScript", "Firebase", "REST / GraphQL"],
    deliverables: [
      "iOS & Android production builds",
      "Offline-first caching & state sync",
      "Biometric auth & push notification flows",
      "App Store & Play Store release support",
    ],
    useCases: [
      "On-demand service & booking apps",
      "Companion mobile apps for SaaS products",
      "Field operations & workforce tools",
    ],
  },
  {
    slug: "ai-and-machine-learning",
    anchorId: "ai-systems",
    title: "AI and Machine Learning",
    category: "AI & Cloud",
    shortDescription:
      "Applied LLM workflows, retrieval-augmented generation (RAG), and predictive automation tailored to your data.",
    fullDescription:
      "We help organizations move past AI prototypes into reliable production systems—implementing semantic search, document intelligence, structured agent pipelines, and evaluation guardrails.",
    startingPrice: "$6,000",
    timeline: "4–8 Weeks",
    icon: "cpu",
    technologies: ["OpenAI", "Gemini API", "Python", "FastAPI", "Vector DB", "LangGraph"],
    deliverables: [
      "Private RAG & semantic search pipelines",
      "Prompt & tool-calling orchestration",
      "Latency, cost & accuracy telemetry",
      "Human-in-the-loop review interfaces",
    ],
    useCases: [
      "Internal knowledge & support copilots",
      "Automated document extraction & triage",
      "AI-assisted analytics & reporting",
    ],
  },
  {
    slug: "ui-ux-design",
    anchorId: "design-systems",
    title: "UI/UX Design",
    category: "Design & Growth",
    shortDescription:
      "User-centered product interfaces, interactive prototypes, and scalable design systems crafted for clarity.",
    fullDescription:
      "Our design process pairs user journey mapping with tokenized Figma and code component systems. We eliminate friction in complex workflows while giving your product a distinctive visual identity.",
    startingPrice: "$3,000",
    timeline: "2–5 Weeks",
    icon: "palette",
    technologies: ["Figma", "Tailwind CSS", "Framer Motion", "shadcn/ui", "Design Tokens"],
    deliverables: [
      "Wireframes & interactive Figma prototypes",
      "Multi-theme color & typography tokens",
      "WCAG-aligned component specifications",
      "Developer-ready handoff & motion specs",
    ],
    useCases: [
      "0-to-1 product UX architecture",
      "Legacy dashboard & workflow redesigns",
      "Multi-brand design system foundations",
    ],
  },
  {
    slug: "e-commerce",
    title: "E-Commerce",
    category: "Platforms",
    shortDescription:
      "Headless storefronts, custom checkout flows, and inventory integrations built for high conversion.",
    fullDescription:
      "We engineer fast, flexible e-commerce experiences that go beyond rigid templates—integrating global payment gateways, real-time inventory, personalized search, and omnichannel fulfillment.",
    startingPrice: "$5,000",
    timeline: "5–9 Weeks",
    icon: "shopping-bag",
    technologies: ["Next.js", "Stripe", "Shopify API", "Cloudinary", "Redis", "MongoDB"],
    deliverables: [
      "Edge-cached product catalog & filtering",
      "Secure Stripe / multi-currency checkout",
      "Order management & webhook automation",
      "Media optimization & analytics tracking",
    ],
    useCases: [
      "Direct-to-consumer (D2C) flagship stores",
      "B2B wholesale ordering portals",
      "Subscription & digital product storefronts",
    ],
  },
  {
    slug: "cloud-computing",
    anchorId: "cloud-devops",
    title: "Cloud Computing",
    category: "AI & Cloud",
    shortDescription:
      "Scalable cloud architectures, serverless backends, and managed database topologies built for resilience.",
    fullDescription:
      "We design and migrate workloads to modern cloud platforms with a focus on high availability, cost predictability, and least-privilege security.",
    startingPrice: "$3,500",
    timeline: "3–6 Weeks",
    icon: "cloud",
    technologies: ["AWS", "Firebase", "Vercel", "Cloudflare", "PostgreSQL", "Terraform"],
    deliverables: [
      "Multi-environment cloud architecture",
      "Automated backups & disaster recovery",
      "IAM hardening & secrets management",
      "Cost & usage observability dashboards",
    ],
    useCases: [
      "Cloud migration & modernization",
      "Serverless & edge API backends",
      "High-availability database scaling",
    ],
  },
  {
    slug: "devops",
    title: "DevOps",
    category: "AI & Cloud",
    shortDescription:
      "Automated CI/CD pipelines, Docker containerization, and zero-downtime release engineering.",
    fullDescription:
      "We streamline how your team ships code—eliminating manual deployments with reproducible containers, automated test gates, preview environments, and real-time alerting.",
    startingPrice: "$3,500",
    timeline: "2–5 Weeks",
    icon: "git-branch",
    technologies: ["Docker", "GitHub Actions", "Kubernetes", "Nginx", "OpenTelemetry"],
    deliverables: [
      "Automated build, lint & test pipelines",
      "Containerized staging & prod environments",
      "Centralized logging & uptime alerts",
      "Runbooks & incident response workflows",
    ],
    useCases: [
      "CI/CD automation for growing teams",
      "Zero-downtime blue/green deployments",
      "Infrastructure-as-code standardization",
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    category: "Design & Growth",
    shortDescription:
      "Technical SEO, conversion rate optimization, and analytics instrumentation that turn traffic into pipeline.",
    fullDescription:
      "We align engineering with growth—implementing structured schema markup, landing page experimentation, attribution tracking, and performance optimization to maximize organic and paid ROI.",
    startingPrice: "$2,000",
    timeline: "Ongoing / 4 Weeks",
    icon: "megaphone",
    technologies: ["Google Analytics 4", "Technical SEO", "Schema.org", "A/B Testing", "CRM"],
    deliverables: [
      "Technical SEO & Core Web Vitals audit",
      "Event & conversion funnel tracking",
      "High-converting campaign landing pages",
      "Monthly performance & growth reporting",
    ],
    useCases: [
      "Product launch demand generation",
      "Organic search & content architecture",
      "Landing page conversion optimization",
    ],
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
    category: "Platforms",
    shortDescription:
      "Multi-tenant SaaS products with role-based access, subscription billing, and usage analytics.",
    fullDescription:
      "We build complete SaaS platforms from MVP to enterprise readiness—covering tenant isolation, SSO/RBAC authentication, Stripe subscription lifecycles, and admin operations.",
    startingPrice: "$7,500",
    timeline: "8–12 Weeks",
    icon: "layers",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Auth", "Redis"],
    deliverables: [
      "Multi-tenant data & auth architecture",
      "Subscription billing & plan entitlements",
      "Admin dashboard & audit logging",
      "Onboarding flows & API key management",
    ],
    useCases: [
      "B2B workflow & analytics SaaS",
      "Developer tools & API platforms",
      "Internal enterprise SaaS modernization",
    ],
  },
  {
    slug: "api-development",
    title: "API Development",
    category: "Engineering",
    shortDescription:
      "Secure, well-documented REST and GraphQL APIs, webhook engines, and third-party integrations.",
    fullDescription:
      "We engineer contract-first APIs with strict input validation, rate limiting, idempotency, and clear OpenAPI documentation so internal teams and partners can integrate effortlessly.",
    startingPrice: "$3,000",
    timeline: "3–6 Weeks",
    icon: "webhook",
    technologies: ["Node.js", "TypeScript", "REST", "GraphQL", "OpenAPI", "Redis"],
    deliverables: [
      "Typed REST / GraphQL API services",
      "OAuth2 / JWT & API key authentication",
      "Rate limiting, caching & webhook retries",
      "Interactive OpenAPI / Swagger docs",
    ],
    useCases: [
      "Microservices & BFF aggregation layers",
      "Payment, ERP & CRM integrations",
      "Public developer API ecosystems",
    ],
  },
  {
    slug: "learning-management-systems",
    title: "Learning Management Systems",
    category: "Platforms",
    shortDescription:
      "Custom LMS platforms with course authoring, cohort tracking, assessments, and certification.",
    fullDescription:
      "We create engaging, scalable learning platforms for edtech startups, academies, and corporate training—supporting video streaming, quizzes, progress analytics, and automated certificates.",
    startingPrice: "$6,500",
    timeline: "6–10 Weeks",
    icon: "graduation-cap",
    technologies: ["Next.js", "TypeScript", "Video Streaming", "MongoDB", "Stripe", "RBAC"],
    deliverables: [
      "Course builder & curriculum management",
      "Student progress, quizzes & certificates",
      "Instructor & cohort admin portals",
      "Subscription & one-time course checkout",
    ],
    useCases: [
      "Cohort-based online academies",
      "Corporate onboarding & compliance LMS",
      "Interactive coding & skill platforms",
    ],
  },
];

export const WORK_PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We align on business goals, user workflows, technical constraints, and success metrics before writing a single line of code.",
    deliverable: "Technical brief & scope alignment",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "Architecture blueprints, database schemas, UI wireframes, and sprint milestones are mapped into a transparent roadmap.",
    deliverable: "System architecture & Figma specs",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Iterative two-week sprints with typed codebases, automated checks, preview deployments, and regular stakeholder demos.",
    deliverable: "Tested modules & staging previews",
  },
  {
    step: "04",
    title: "Launch",
    description:
      "Production hardening, performance verification, zero-downtime deployment, monitoring setup, and clean team handoff.",
    deliverable: "Live release & documentation",
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    title: "Senior Engineering Craft",
    description:
      "Every codebase is written with strict TypeScript, clean component boundaries, and long-term maintainability in mind.",
    icon: "code",
  },
  {
    title: "Predictable Sprint Velocity",
    description:
      "Clear weekly milestones and live preview links keep you informed at every stage without surprises.",
    icon: "zap",
  },
  {
    title: "Security & Scale by Default",
    description:
      "Input validation, least-privilege access, and performance budgets are built in from day one.",
    icon: "shield",
  },
  {
    title: "Integrated Product Partnership",
    description:
      "We collaborate directly with your founders, designers, and engineers as one unified product team.",
    icon: "users",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_LIST.find((service) => service.slug === slug);
}
