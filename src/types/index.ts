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
