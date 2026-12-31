import type { FooterColumn, NavItem } from "@/types";

export const SITE_CONFIG = {
  name: "DigiCraft",
  legalName: "DigiCraft Technologies",
  tagline: "Engineering Digital Products & Intelligent Systems",
  description:
    "Premium digital technology company crafting scalable web platforms, AI-powered products, cloud architectures, and high-craft user experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.digicraft.one",
  email: "hello@digicraft.one",
  phone: "+1 (555) 234-5678",
  location: "San Francisco • Bengaluru • Remote",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    x: "https://x.com",
  },
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Tech Stack", href: "/tech-stack" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Capabilities",
    links: [
      { label: "Services", href: "/services" },
      { label: "Products", href: "/products" },
      { label: "Projects", href: "/projects" },
      { label: "Tech Stack", href: "/tech-stack" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Clients", href: "/clients" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];
