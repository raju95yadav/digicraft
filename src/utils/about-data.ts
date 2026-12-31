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
    value: "40+",
    label: "Products Shipped",
    detail: "Placeholder sample metric across web, mobile & AI",
  },
  {
    value: "99.9%",
    label: "Uptime Target",
    detail: "Cloud-native architectures built for resilience",
  },
  {
    value: "96%",
    label: "Client Retention",
    detail: "Sample partnership continuity rate",
  },
  {
    value: "24h",
    label: "Response SLA",
    detail: "Dedicated engineering communication",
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

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-1",
    name: "Aarav Sharma",
    role: "Founder & Principal Architect (Sample)",
    bio: "Leads system architecture, distributed cloud design, and technical strategy across client engagements.",
    avatarUrl: "/team/avatar-1.svg",
    specialty: "System Architecture",
  },
  {
    id: "tm-2",
    name: "Riya Nair",
    role: "Head of Product Design (Sample)",
    bio: "Shapes design systems, interaction patterns, and accessible user journeys across web and mobile.",
    avatarUrl: "/team/avatar-2.svg",
    specialty: "Design Systems",
  },
  {
    id: "tm-3",
    name: "Kabir Verma",
    role: "Lead AI & Backend Engineer (Sample)",
    bio: "Designs retrieval pipelines, structured LLM workflows, and high-throughput API services.",
    avatarUrl: "/team/avatar-3.svg",
    specialty: "AI & APIs",
  },
  {
    id: "tm-4",
    name: "Ananya Rao",
    role: "Staff Frontend Engineer (Sample)",
    bio: "Specializes in Next.js App Router, Framer Motion choreography, and Core Web Vitals optimization.",
    avatarUrl: "/team/avatar-4.svg",
    specialty: "Frontend & Motion",
  },
];

export const ACHIEVEMENTS_SATISFACTION: AchievementItem[] = [
  {
    metric: "4.9 / 5.0",
    title: "Client Satisfaction (Sample)",
    description:
      "Consistent post-launch feedback across discovery, code quality, and sprint communication.",
    icon: "award",
  },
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
];
