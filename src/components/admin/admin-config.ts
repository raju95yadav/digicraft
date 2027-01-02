export type AdminSectionId =
  | "overview"
  | "services"
  | "projects"
  | "products"
  | "technologies"
  | "testimonials"
  | "team"
  | "messages"
  | "subscribers"
  | "blog"
  | "users";

export type AdminModuleId = Exclude<AdminSectionId, "overview">;

export interface AdminRecord {
  id?: string;
  _id?: string;
  [key: string]: unknown;
}

export interface AdminFieldDef {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "number" | "array" | "boolean" | "image";
  required?: boolean;
  minLength?: number;
  options?: string[];
  placeholder?: string;
}

export interface AdminModuleConfig {
  id: AdminModuleId;
  label: string;
  singularLabel: string;
  endpoint: string;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
  filterKey?: string;
  filterOptions?: string[];
  fields: AdminFieldDef[];
}

export const ADMIN_MODULES: Record<AdminModuleId, AdminModuleConfig> = {
  services: {
    id: "services",
    label: "Services",
    singularLabel: "Service",
    endpoint: "/api/services",
    canCreate: true,
    canEdit: true,
    canDelete: true,
    filterKey: "category",
    filterOptions: ["All", "Engineering", "AI & Cloud", "Design & Growth", "Platforms"],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, minLength: 2, placeholder: "Web Development" },
      { name: "slug", label: "Slug", type: "text", required: true, minLength: 2, placeholder: "web-development" },
      { name: "category", label: "Category", type: "select", required: true, options: ["Engineering", "AI & Cloud", "Design & Growth", "Platforms"] },
      { name: "startingPrice", label: "Starting Price", type: "text", required: true, minLength: 2, placeholder: "$4,500" },
      { name: "timeline", label: "Timeline", type: "text", required: true, minLength: 2, placeholder: "4–8 Weeks" },
      { name: "icon", label: "Icon Key", type: "select", required: true, options: ["code", "smartphone", "cpu", "palette", "shopping-bag", "cloud", "git-branch", "megaphone", "layers", "webhook", "graduation-cap"] },
      { name: "shortDescription", label: "Short Description", type: "textarea", required: true, minLength: 10 },
      { name: "fullDescription", label: "Full Description", type: "textarea", required: true, minLength: 10 },
      { name: "technologies", label: "Technologies (comma-separated)", type: "array", placeholder: "Next.js, TypeScript, Tailwind CSS" },
      { name: "deliverables", label: "Deliverables (comma-separated)", type: "array" },
      { name: "useCases", label: "Use Cases (comma-separated)", type: "array" },
      { name: "featured", label: "Featured", type: "boolean" },
    ],
  },
  projects: {
    id: "projects",
    label: "Projects",
    singularLabel: "Project",
    endpoint: "/api/projects",
    canCreate: true,
    canEdit: true,
    canDelete: true,
    filterKey: "category",
    filterOptions: ["All", "Fintech", "AI & SaaS", "E-Commerce", "Cloud & DevOps", "EdTech"],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, minLength: 2, placeholder: "NovaLedger Treasury Hub" },
      { name: "slug", label: "Slug", type: "text", required: true, minLength: 2, placeholder: "novaledger-treasury-hub" },
      { name: "category", label: "Category", type: "select", required: true, options: ["Fintech", "AI & SaaS", "E-Commerce", "Cloud & DevOps", "EdTech"] },
      { name: "client", label: "Client", type: "text", required: true, minLength: 2, placeholder: "FinEdge Labs" },
      { name: "year", label: "Year", type: "text", required: true, minLength: 4, placeholder: "2026" },
      { name: "imageUrl", label: "Project Image URL", type: "image", required: true, placeholder: "/projects/project-fintech.svg" },
      { name: "liveUrl", label: "Live URL", type: "text", required: true, placeholder: "https://www.digicraft.prime" },
      { name: "summary", label: "Summary", type: "textarea", required: true, minLength: 10 },
      { name: "challenge", label: "Challenge", type: "textarea", required: true, minLength: 10 },
      { name: "solution", label: "Solution", type: "textarea", required: true, minLength: 10 },
      { name: "techStack", label: "Tech Stack (comma-separated)", type: "array", placeholder: "Next.js, TypeScript, Firebase" },
      { name: "impact", label: "Impact Highlights (comma-separated)", type: "array" },
      { name: "featured", label: "Featured", type: "boolean" },
    ],
  },
  products: {
    id: "products",
    label: "Products",
    singularLabel: "Product",
    endpoint: "/api/products",
    canCreate: true,
    canEdit: true,
    canDelete: true,
    filterKey: "category",
    filterOptions: ["All", "Design Systems", "AI & Automation", "Observability", "Developer Tools"],
    fields: [
      { name: "name", label: "Product Name", type: "text", required: true, minLength: 2, placeholder: "Pixel" },
      { name: "slug", label: "Slug", type: "text", required: true, minLength: 2, placeholder: "pixel" },
      { name: "category", label: "Category", type: "select", required: true, options: ["Design Systems", "AI & Automation", "Observability", "Developer Tools"] },
      { name: "status", label: "Status", type: "select", required: true, options: ["Live", "Beta", "Coming Soon"] },
      { name: "tagline", label: "Tagline", type: "text", required: true, minLength: 4 },
      { name: "description", label: "Description", type: "textarea", required: true, minLength: 10 },
      { name: "imageUrl", label: "Screenshot URL", type: "image", required: true, placeholder: "/products/pixel.svg" },
      { name: "externalUrl", label: "External URL", type: "text", required: true, placeholder: "https://www.digicraft.prime" },
      { name: "techStack", label: "Tech Stack (comma-separated)", type: "array" },
      { name: "features", label: "Features (comma-separated)", type: "array" },
    ],
  },
  technologies: {
    id: "technologies",
    label: "Technologies",
    singularLabel: "Technology",
    endpoint: "/api/technologies",
    canCreate: true,
    canEdit: true,
    canDelete: true,
    filterKey: "category",
    filterOptions: [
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
    ],
    fields: [
      { name: "name", label: "Technology Name", type: "text", required: true, minLength: 1, placeholder: "Next.js" },
      {
        name: "category",
        label: "Category",
        type: "select",
        required: true,
        options: [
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
        ],
      },
      { name: "shortCode", label: "Short Code (1-4 chars)", type: "text", required: true, minLength: 1, placeholder: "NX" },
      { name: "level", label: "Level", type: "select", required: true, options: ["Core", "Production", "Specialized"] },
      { name: "proficiency", label: "Proficiency (1-100)", type: "number", required: true },
      { name: "description", label: "Description", type: "textarea", required: true, minLength: 6 },
    ],
  },
  testimonials: {
    id: "testimonials",
    label: "Testimonials",
    singularLabel: "Testimonial",
    endpoint: "/api/testimonials",
    canCreate: true,
    canEdit: true,
    canDelete: true,
    filterKey: "rating",
    filterOptions: ["All", "5", "4", "3"],
    fields: [
      { name: "author", label: "Author Name", type: "text", required: true, minLength: 2 },
      { name: "role", label: "Role", type: "text", required: true, minLength: 2 },
      { name: "company", label: "Company", type: "text", required: true, minLength: 2 },
      { name: "projectType", label: "Project Type", type: "text", required: true, minLength: 2, placeholder: "Web Platform" },
      { name: "rating", label: "Rating (1-5)", type: "number", required: true },
      { name: "avatarUrl", label: "Avatar URL", type: "image", required: true, placeholder: "/team/avatar-1.svg" },
      { name: "quote", label: "Quote", type: "textarea", required: true, minLength: 10 },
    ],
  },
  team: {
    id: "team",
    label: "Team Members",
    singularLabel: "Team Member",
    endpoint: "/api/team",
    canCreate: true,
    canEdit: true,
    canDelete: true,
    fields: [
      { name: "name", label: "Full Name", type: "text", required: true, minLength: 2 },
      { name: "role", label: "Role", type: "text", required: true, minLength: 2 },
      { name: "specialty", label: "Specialty", type: "text", required: true, minLength: 2 },
      { name: "order", label: "Display Order", type: "number", required: true },
      { name: "avatarUrl", label: "Avatar URL", type: "image", required: true, placeholder: "/team/avatar-1.svg" },
      { name: "bio", label: "Bio", type: "textarea", required: true, minLength: 10 },
    ],
  },
  messages: {
    id: "messages",
    label: "Contact Messages",
    singularLabel: "Message",
    endpoint: "/api/contact",
    canCreate: false,
    canEdit: false,
    canDelete: true,
    filterKey: "status",
    filterOptions: ["All", "new", "reviewed", "replied"],
    fields: [],
  },
  subscribers: {
    id: "subscribers",
    label: "Newsletter",
    singularLabel: "Subscriber",
    endpoint: "/api/newsletter",
    canCreate: false,
    canEdit: false,
    canDelete: false,
    filterKey: "status",
    filterOptions: ["All", "subscribed", "unsubscribed"],
    fields: [],
  },
  blog: {
    id: "blog",
    label: "Blog Posts",
    singularLabel: "Blog Post",
    endpoint: "/api/blog",
    canCreate: true,
    canEdit: true,
    canDelete: true,
    fields: [
      { name: "title", label: "Title", type: "text", required: true, minLength: 3 },
      { name: "slug", label: "Slug", type: "text", required: true, minLength: 2 },
      { name: "category", label: "Category", type: "text", required: true, minLength: 2, placeholder: "Engineering" },
      { name: "author", label: "Author", type: "text", required: true, minLength: 2, placeholder: "DigiCraft Team" },
      { name: "coverImage", label: "Cover Image URL", type: "image", required: true, placeholder: "/projects/project-ai.svg" },
      { name: "excerpt", label: "Excerpt", type: "textarea", required: true, minLength: 10 },
      { name: "content", label: "Content", type: "textarea", required: true, minLength: 20 },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
  users: {
    id: "users",
    label: "Admin Users",
    singularLabel: "Admin User",
    endpoint: "/api/users",
    canCreate: true,
    canEdit: false,
    canDelete: true,
    fields: [
      { name: "name", label: "Full Name", type: "text", required: true, minLength: 2 },
      { name: "email", label: "Email Address", type: "text", required: true, minLength: 4 },
      { name: "password", label: "Password (min 8 chars)", type: "text", required: true, minLength: 8 },
      { name: "role", label: "Role", type: "select", required: true, options: ["admin"] },
    ],
  },
};

export const ADMIN_NAV_MODULES: AdminModuleId[] = [
  "services",
  "projects",
  "products",
  "technologies",
  "testimonials",
  "team",
  "messages",
  "subscribers",
  "blog",
  "users",
];

export function getRecordId(record: AdminRecord): string {
  return String(record.id || record._id || "");
}
