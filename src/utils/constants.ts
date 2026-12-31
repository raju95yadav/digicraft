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
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Web & App Engineering",
        href: "/services#web-engineering",
        description: "High-performance Next.js platforms and full-stack apps.",
        icon: "code",
      },
      {
        label: "AI & Intelligent Systems",
        href: "/services#ai-systems",
        description: "Custom LLM workflows, RAG pipelines, and automation.",
        icon: "cpu",
      },
      {
        label: "Cloud & DevOps",
        href: "/services#cloud-devops",
        description: "Resilient infrastructure, CI/CD, and edge deployments.",
        icon: "cloud",
      },
      {
        label: "Product Design Systems",
        href: "/services#design-systems",
        description: "Accessible UI kits, motion craft, and brand systems.",
        icon: "palette",
      },
    ],
  },
  { label: "Tech Stack", href: "/tech-stack" },
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "DigiFlow Studio",
        href: "/products#digiflow",
        description: "Visual workflow orchestration for modern product teams.",
        icon: "layers",
      },
      {
        label: "CraftAI Engine",
        href: "/products#craftai",
        description: "Enterprise AI gateway with observability and guardrails.",
        icon: "sparkles",
      },
      {
        label: "CloudPulse Monitor",
        href: "/products#cloudpulse",
        description: "Real-time edge telemetry and latency diagnostics.",
        icon: "zap",
      },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Clients", href: "/clients" },
  { label: "Contact", href: "/contact" },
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
