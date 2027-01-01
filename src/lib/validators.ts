import { z } from "zod";

export const serviceSchema = z.object({
  slug: z.string().trim().min(2),
  anchorId: z.string().trim().optional(),
  title: z.string().trim().min(2),
  category: z.enum(["Engineering", "AI & Cloud", "Design & Growth", "Platforms"]),
  shortDescription: z.string().trim().min(10),
  fullDescription: z.string().trim().min(10),
  startingPrice: z.string().trim().min(2),
  timeline: z.string().trim().min(2),
  icon: z.string().trim().min(1).default("code"),
  technologies: z.array(z.string().trim().min(1)).default([]),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  useCases: z.array(z.string().trim().min(1)).default([]),
  featured: z.boolean().default(false),
});

export const projectSchema = z.object({
  slug: z.string().trim().min(2),
  title: z.string().trim().min(2),
  category: z.enum(["Fintech", "AI & SaaS", "E-Commerce", "Cloud & DevOps", "EdTech"]),
  client: z.string().trim().min(2),
  year: z.string().trim().min(4),
  summary: z.string().trim().min(10),
  challenge: z.string().trim().min(10),
  solution: z.string().trim().min(10),
  impact: z.array(z.string().trim().min(1)).default([]),
  imageUrl: z.string().trim().min(1),
  techStack: z.array(z.string().trim().min(1)).default([]),
  liveUrl: z.string().trim().url(),
  featured: z.boolean().default(false),
});

export const productSchema = z.object({
  slug: z.string().trim().min(2),
  anchorId: z.string().trim().optional(),
  name: z.string().trim().min(2),
  category: z.enum(["Design Systems", "AI & Automation", "Observability", "Developer Tools"]),
  tagline: z.string().trim().min(4),
  description: z.string().trim().min(10),
  status: z.enum(["Live", "Beta", "Coming Soon"]).default("Live"),
  imageUrl: z.string().trim().min(1),
  externalUrl: z.string().trim().url(),
  techStack: z.array(z.string().trim().min(1)).default([]),
  features: z.array(z.string().trim().min(1)).default([]),
});

export const technologySchema = z.object({
  name: z.string().trim().min(1),
  category: z.enum([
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
  ]),
  shortCode: z.string().trim().min(1).max(4),
  description: z.string().trim().min(6),
  proficiency: z.number().int().min(1).max(100).default(90),
  level: z.enum(["Core", "Production", "Specialized"]).default("Production"),
});

export const testimonialSchema = z.object({
  author: z.string().trim().min(2),
  role: z.string().trim().min(2),
  company: z.string().trim().min(2),
  projectType: z.string().trim().min(2).default("Web Platform"),
  quote: z.string().trim().min(10),
  avatarUrl: z.string().trim().default("/team/avatar-1.svg"),
  rating: z.number().int().min(1).max(5).default(5),
});

export const teamMemberSchema = z.object({
  name: z.string().trim().min(2),
  role: z.string().trim().min(2),
  bio: z.string().trim().min(10),
  avatarUrl: z.string().trim().default("/team/avatar-1.svg"),
  specialty: z.string().trim().min(2),
  order: z.number().int().default(0),
});

export const blogPostSchema = z.object({
  slug: z.string().trim().min(2),
  title: z.string().trim().min(3),
  category: z.string().trim().min(2).default("Engineering"),
  author: z.string().trim().min(2).default("DigiCraft Team"),
  excerpt: z.string().trim().min(10),
  content: z.string().trim().min(20),
  coverImage: z.string().trim().default("/projects/project-ai.svg"),
  published: z.boolean().default(true),
});

export const userCreateSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  password: z.string().min(8, "Password must be at least 8 characters."),
  role: z.enum(["admin"]).default("admin"),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(7, "Please enter a valid phone number."),
  subject: z.string().trim().min(3, "Please enter a brief subject."),
  message: z.string().trim().min(10, "Please enter a message (at least 10 characters)."),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid admin email."),
  password: z.string().min(1, "Password is required."),
});
