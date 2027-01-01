export type TechCategoryName =
  | "Frontend"
  | "Mobile"
  | "Backend"
  | "Databases"
  | "Cloud"
  | "AI"
  | "Data Science"
  | "Design"
  | "Testing"
  | "Security"
  | "Messaging"
  | "CMS"
  | "Blockchain"
  | "Monitoring"
  | "Collaboration";

export type TechCategoryFilter = "All" | TechCategoryName;

export type ProficiencyLevel = "Core" | "Production" | "Specialized";

export interface TechStackItem {
  id: string;
  name: string;
  category: TechCategoryName;
  shortCode: string;
  description: string;
  proficiency: number;
  level: ProficiencyLevel;
}

export const TECH_STACK_CATEGORIES: TechCategoryFilter[] = [
  "All",
  "Frontend",
  "Mobile",
  "Backend",
  "Databases",
  "Cloud",
  "AI",
  "Data Science",
  "Design",
  "Testing",
  "Security",
  "Messaging",
  "CMS",
  "Blockchain",
  "Monitoring",
  "Collaboration",
];
