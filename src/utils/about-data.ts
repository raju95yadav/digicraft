export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface MissionVisionItem {
  type: "Mission" | "Vision";
  title: string;
  description: string;
  icon: "target" | "compass";
}

export interface AboutServiceSummary {
  title: string;
  description: string;
  href: string;
  icon: "code" | "cpu" | "cloud" | "palette";
}

export interface ValueItem {
  title: string;
  description: string;
  icon: "shield" | "zap" | "layers" | "heart" | "sparkles" | "users";
}

export interface TimelineEntry {
  year: string;
  badge: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
  specialty: string;
}

export interface AchievementItem {
  metric: string;
  title: string;
  description: string;
  icon: "award" | "check" | "trending" | "clock";
}

export const ABOUT_INTRO = {
  eyebrow: "About DigiCraft",
  title: "Crafting Digital Products with Engineering Discipline",
  subtitle:
    "We are a multidisciplinary technology studio combining product architecture, modern web engineering, and applied AI.",
  paragraphs: [
    "Founded with a focus on clean architecture and measurable business outcomes, DigiCraft helps startups and growing enterprises design, build, and scale resilient digital platforms.",
    "Rather than shipping bloated templates, our engineers and designers work as an integrated pod—owning everything from system design and API contracts to micro-interactions and production observability.",
  ],
  highlights: [
    "Full-stack product ownership",
    "Transparent sprint-based delivery",
    "Performance & security first",
    "Long-term technical partnership",
  ],
};

export const ABOUT_STATS: StatItem[] = [
  {
    value: "99.9%",
    label: "Uptime Target",
    detail: "Cloud-native architectures built for resilience",
  },
  {
    value: "24h",
    label: "Response SLA",
    detail: "Dedicated engineering communication",
  },
  {
    value: "100%",
    label: "Code Ownership",
    detail: "Full repository and IP handoff",
  },
  {
    value: "2-Week",
    label: "Sprint Cadence",
    detail: "Iterative milestone delivery",
  },
];

export const MISSION_VISION: MissionVisionItem[] = [
  {
    type: "Mission",
    title: "Turn Complex Ideas into Reliable Software",
    description:
      "Empower ambitious teams with maintainable codebases, intuitive interfaces, and intelligent automation that accelerate real-world growth.",
    icon: "target",
  },
  {
    type: "Vision",
    title: "Set the Benchmark for Modern Digital Craft",
    description:
      "Become the trusted engineering partner for next-generation digital companies—where speed of execution never compromises architectural quality.",
    icon: "compass",
  },
];

export const SERVICES_OVERVIEW: AboutServiceSummary[] = [
  {
    title: "Web & SaaS Platforms",
    description: "Next.js, TypeScript, and scalable full-stack architectures.",
    href: "/services#web-engineering",
    icon: "code",
  },
  {
    title: "AI & Automation",
    description: "LLM workflows, semantic search, and intelligent agents.",
    href: "/services#ai-systems",
    icon: "cpu",
  },
  {
    title: "Cloud & DevOps",
    description: "Automated CI/CD, containers, and edge infrastructure.",
    href: "/services#cloud-devops",
    icon: "cloud",
  },
  {
    title: "Design Systems",
    description: "Tokenized UI kits, motion systems, and accessible UX.",
    href: "/services#design-systems",
    icon: "palette",
  },
];

export const COMPANY_GOALS: string[] = [
  "Deliver production-ready software with zero unnecessary complexity.",
  "Bridge human-centered product design with strict TypeScript engineering.",
  "Help teams adopt practical, observable AI workflows safely.",
  "Expand our in-house developer tools including Pixel and Excela.",
];

export const CORE_VALUES: ValueItem[] = [
  {
    title: "Engineering Rigor",
    description:
      "Clean abstractions, typed contracts, and automated checks keep every codebase healthy as it scales.",
    icon: "shield",
  },
  {
    title: "High-Velocity Execution",
    description:
      "Iterative weekly milestones ensure stakeholders see tangible progress from week one.",
    icon: "zap",
  },
  {
    title: "Craft in Every Detail",
    description:
      "Typography, spacing, accessibility, and motion are treated as first-class engineering requirements.",
    icon: "sparkles",
  },
  {
    title: "Modular Thinking",
    description:
      "Reusable components and decoupled services make future features faster and safer to ship.",
    icon: "layers",
  },
  {
    title: "Radical Transparency",
    description:
      "Clear documentation, honest trade-offs, and direct access to the engineers building your product.",
    icon: "users",
  },
  {
    title: "User-First Empathy",
    description:
      "Every technical decision is measured by how fast and intuitive it feels for the end user.",
    icon: "heart",
  },
];

export const COMPANY_TIMELINE: TimelineEntry[] = [
  {
    year: "2022",
    badge: "Foundation",
    title: "Studio Launch & Core Web Practice",
    description:
      "Started as a focused engineering collective building high-speed React and Node.js applications for early-stage founders.",
  },
  {
    year: "2023",
    badge: "Scale",
    title: "Design Systems & Cloud Architecture",
    description:
      "Expanded into tokenized UI design systems, multi-tenant SaaS platforms, and automated cloud deployment pipelines.",
  },
  {
    year: "2024",
    badge: "Innovation",
    title: "Applied AI & Product Lab",
    description:
      "Launched our internal R&D track for LLM workflows and began developing Pixel and Excela.",
  },
  {
    year: "2025–2026",
    badge: "Present",
    title: "Full-Cycle Digital Technology Partner",
    description:
      "Operating globally across web, AI, and product engineering—helping teams ship durable software at scale.",
  },
];

export const ACHIEVEMENTS_SATISFACTION: AchievementItem[] = [
  {
    metric: "95+ Score",
    title: "Performance Benchmarks",
    description:
      "Production builds tuned for Core Web Vitals, accessibility, and fast first-contentful paint.",
    icon: "trending",
  },
  {
    metric: "100%",
    title: "Code Ownership",
    description:
      "Clean repositories, documentation, and handoff playbooks owned completely by your team.",
    icon: "check",
  },
  {
    metric: "2x Faster",
    title: "Time-to-Market",
    description:
      "Modular starter foundations and reusable UI kits accelerate initial product launches.",
    icon: "clock",
  },
  {
    metric: "24/7",
    title: "Cloud Observability",
    description:
      "Automated health checks, tracing, and proactive alerting across production deployments.",
    icon: "award",
  },
];
