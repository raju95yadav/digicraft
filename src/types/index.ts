export type NavIconName =
  | "code"
  | "cpu"
  | "cloud"
  | "palette"
  | "sparkles"
  | "layers"
  | "shield"
  | "zap";

export interface NavSubItem {
  label: string;
  href: string;
  description: string;
  icon: NavIconName;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavSubItem[];
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  features: string[];
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  imageUrl: string;
  tags: string[];
  featured?: boolean;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  status: "live" | "beta" | "coming-soon";
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  avatarUrl?: string;
  rating: number;
}

export interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
