export type ProductCategory =
  | "All"
  | "Design Systems"
  | "AI & Automation"
  | "Observability"
  | "Developer Tools";

export interface ProductRecord {
  _id?: string;
  slug: string;
  anchorId?: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  tagline: string;
  description: string;
  status: "Live" | "Beta" | "Coming Soon";
  imageUrl: string;
  externalUrl: string;
  techStack: string[];
  features: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Design Systems",
  "AI & Automation",
  "Observability",
  "Developer Tools",
];

export const PRODUCTS_LIST: ProductRecord[] = [
  {
    slug: "pixel",
    anchorId: "digiflow",
    name: "Pixel",
    category: "Design Systems",
    tagline: "Visual Design-to-Code & Asset Studio",
    description:
      "A creative-engineering workspace that bridges design tokens, responsive component previews, and lossless media optimization for frontend teams.",
    status: "Live",
    imageUrl: "/products/pixel.svg",
    externalUrl: "https://www.digicraft.one",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas API"],
    features: [
      "Automated CSS & Tailwind token export",
      "Multi-viewport responsive component previewer",
      "Lossless SVG, WebP & AVIF optimization pipeline",
      "Git-friendly design token versioning",
    ],
  },
  {
    slug: "excela",
    anchorId: "craftai",
    name: "Excela",
    category: "AI & Automation",
    tagline: "Intelligent Data & Spreadsheet Automation",
    description:
      "Transform raw operational spreadsheets into validated JSON APIs, automated executive reports, and AI-assisted business dashboards.",
    status: "Beta",
    imageUrl: "/products/excela.svg",
    externalUrl: "https://www.digicraft.one",
    techStack: ["React", "Node.js", "Gemini API", "PostgreSQL"],
    features: [
      "Natural-language formula & SQL query builder",
      "One-click CSV/XLSX to REST endpoint publishing",
      "Schema validation rules with webhook triggers",
      "Role-based access & audit history",
    ],
  },
  {
    slug: "cloudpulse-monitor",
    anchorId: "cloudpulse",
    name: "CloudPulse Monitor",
    category: "Observability",
    tagline: "Real-Time Edge Telemetry & Latency Diagnostics",
    description:
      "Lightweight observability suite built for Next.js and serverless workloads to track p95 latency, uptime checks, and regional edge health.",
    status: "Live",
    imageUrl: "/products/cloudpulse.svg",
    externalUrl: "https://www.digicraft.one",
    techStack: ["OpenTelemetry", "Redis", "Next.js", "Edge Functions"],
    features: [
      "Global synthetic uptime probes every 30s",
      "p50/p95/p99 API endpoint latency tracking",
      "Slack, Discord & webhook anomaly alerts",
      "Zero-config SDK for App Router APIs",
    ],
  },
  {
    slug: "craftui-kit",
    name: "CraftUI Kit",
    category: "Developer Tools",
    tagline: "Motion-Ready React & Tailwind Component Kit",
    description:
      "Production-tested accessible UI blocks, dashboard shells, and Framer Motion primitives engineered for dark-first SaaS applications.",
    status: "Coming Soon",
    imageUrl: "/products/craftui.svg",
    externalUrl: "https://www.digicraft.one",
    techStack: ["React 19", "Tailwind v4", "shadcn/ui", "Framer Motion"],
    features: [
      "60+ copy-paste accessible dark-mode blocks",
      "Built-in keyboard navigation & ARIA support",
      "Composable Framer Motion reveal presets",
      "Strict TypeScript props & token theming",
    ],
  },
];
