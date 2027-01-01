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
