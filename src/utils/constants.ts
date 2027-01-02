import type { NavItem } from "@/types";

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

export const OTHERS_LINKS = [
  { label: "Careers", href: "https://career.digicraft.one" },
  { label: "Marketplace", href: "https://marketplace.digicraft.one" },
  { label: "Media", href: "https://media.digicraft.one" },
] as const;

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Work",
    href: "/projects",
    children: [
      {
        label: "Clients",
        href: "/clients",
        description: "Organizations partnering with DigiCraft.",
        icon: "shield",
      },
      {
        label: "Projects",
        href: "/projects",
        description: "Case studies and shipped digital platforms.",
        icon: "layers",
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "All Services",
        href: "/services",
        description: "Web, mobile, AI/ML, cloud, and UI/UX engineering.",
        icon: "code",
      },
      {
        label: "Tech Stack",
        href: "/tech-stack",
        description: "Frameworks, cloud platforms, and AI tooling.",
        icon: "cpu",
      },
    ],
  },
  { label: "Products", href: "/products" },
  { label: "Pricing", href: "/contact" },
  { label: "About", href: "/about" },
];
