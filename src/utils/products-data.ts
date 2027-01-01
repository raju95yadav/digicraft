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
