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
