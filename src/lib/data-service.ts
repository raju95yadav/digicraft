import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { COLLECTIONS } from "@/lib/collections";
import { firestoreDb, isFirebaseConfigured } from "@/lib/firebase";
import { TEAM_MEMBERS, type TeamMember } from "@/utils/about-data";
import { CLIENT_REVIEWS, type ClientReviewItem } from "@/utils/clients-data";
import { PRODUCTS_LIST, type ProductRecord } from "@/utils/products-data";
import {
  getProjectBySlug,
  PROJECTS_LIST,
  type ProjectRecord,
} from "@/utils/projects-data";
import {
  getServiceBySlug,
  SERVICES_LIST,
  type ServiceDetail,
  type ServiceIconName,
} from "@/utils/services-data";
import {
  TECH_STACK_ITEMS,
  type TechStackItem,
} from "@/utils/tech-stack-data";

export interface BlogPostRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  excerpt: string;
  content: string;
  coverImage: string;
  published: boolean;
}

export async function getProductsData(): Promise<ProductRecord[]> {
  "use cache";
  if (!isFirebaseConfigured()) return PRODUCTS_LIST;

  try {
    const q = query(
      collection(firestoreDb, COLLECTIONS.PRODUCTS),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return PRODUCTS_LIST;

    return snapshot.docs.map((item) => {
      const doc = item.data();
      return {
        _id: item.id,
        slug: String(doc.slug || item.id),
        anchorId: doc.anchorId ? String(doc.anchorId) : undefined,
        name: String(doc.name || ""),
        category: doc.category as ProductRecord["category"],
        tagline: String(doc.tagline || ""),
        description: String(doc.description || ""),
        status: (doc.status || "Live") as ProductRecord["status"],
        imageUrl: String(doc.imageUrl || "/products/pixel.svg"),
        externalUrl: String(doc.externalUrl || "https://www.digicraft.one"),
        techStack: Array.isArray(doc.techStack) ? doc.techStack.map(String) : [],
        features: Array.isArray(doc.features) ? doc.features.map(String) : [],
      };
    });
  } catch {
    return PRODUCTS_LIST;
  }
}

export async function getProjectsData(): Promise<ProjectRecord[]> {
  "use cache";
  if (!isFirebaseConfigured()) return PROJECTS_LIST;

  try {
    const q = query(
      collection(firestoreDb, COLLECTIONS.PROJECTS),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return PROJECTS_LIST;

    return snapshot.docs.map((item) => {
      const doc = item.data();
      return {
        _id: item.id,
        slug: String(doc.slug || item.id),
        title: String(doc.title || ""),
        category: doc.category as ProjectRecord["category"],
        client: String(doc.client || ""),
        year: String(doc.year || ""),
        summary: String(doc.summary || ""),
        challenge: String(doc.challenge || ""),
        solution: String(doc.solution || ""),
        impact: Array.isArray(doc.impact) ? doc.impact.map(String) : [],
        imageUrl: String(doc.imageUrl || "/projects/project-fintech.svg"),
        techStack: Array.isArray(doc.techStack) ? doc.techStack.map(String) : [],
        liveUrl: String(doc.liveUrl || "https://www.digicraft.one"),
        featured: Boolean(doc.featured),
      };
    });
  } catch {
    return PROJECTS_LIST;
  }
}

export async function getProjectDetailBySlug(
  slug: string
): Promise<ProjectRecord | undefined> {
  "use cache";
  if (!isFirebaseConfigured()) return getProjectBySlug(slug);

  try {
    const q = query(
      collection(firestoreDb, COLLECTIONS.PROJECTS),
      where("slug", "==", slug),
      limit(1)
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return getProjectBySlug(slug);

    const item = snapshot.docs[0];
    const doc = item.data();
    return {
      _id: item.id,
      slug: String(doc.slug || item.id),
      title: String(doc.title || ""),
      category: doc.category as ProjectRecord["category"],
      client: String(doc.client || ""),
      year: String(doc.year || ""),
      summary: String(doc.summary || ""),
      challenge: String(doc.challenge || ""),
      solution: String(doc.solution || ""),
      impact: Array.isArray(doc.impact) ? doc.impact.map(String) : [],
      imageUrl: String(doc.imageUrl || "/projects/project-fintech.svg"),
      techStack: Array.isArray(doc.techStack) ? doc.techStack.map(String) : [],
      liveUrl: String(doc.liveUrl || "https://www.digicraft.one"),
      featured: Boolean(doc.featured),
    };
  } catch {
    return getProjectBySlug(slug);
  }
}

export async function getServicesData(): Promise<ServiceDetail[]> {
  "use cache";
  if (!isFirebaseConfigured()) return SERVICES_LIST;

  try {
    const q = query(
      collection(firestoreDb, COLLECTIONS.SERVICES),
      orderBy("createdAt", "asc")
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return SERVICES_LIST;

    return snapshot.docs.map((item) => {
      const doc = item.data();
      return {
        slug: String(doc.slug || item.id),
        anchorId: doc.anchorId ? String(doc.anchorId) : undefined,
        title: String(doc.title || ""),
        category: doc.category as ServiceDetail["category"],
        shortDescription: String(doc.shortDescription || ""),
        fullDescription: String(doc.fullDescription || ""),
        startingPrice: String(doc.startingPrice || ""),
        timeline: String(doc.timeline || ""),
        icon: String(doc.icon || "code") as ServiceIconName,
        technologies: Array.isArray(doc.technologies)
          ? doc.technologies.map(String)
          : [],
        deliverables: Array.isArray(doc.deliverables)
          ? doc.deliverables.map(String)
          : [],
        useCases: Array.isArray(doc.useCases) ? doc.useCases.map(String) : [],
      };
    });
  } catch {
    return SERVICES_LIST;
  }
}

export async function getServiceDetailBySlug(
  slug: string
): Promise<ServiceDetail | undefined> {
  "use cache";
  if (!isFirebaseConfigured()) return getServiceBySlug(slug);

  try {
    const q = query(
      collection(firestoreDb, COLLECTIONS.SERVICES),
      where("slug", "==", slug),
      limit(1)
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return getServiceBySlug(slug);

    const item = snapshot.docs[0];
    const doc = item.data();
    return {
      slug: String(doc.slug || item.id),
      anchorId: doc.anchorId ? String(doc.anchorId) : undefined,
      title: String(doc.title || ""),
      category: doc.category as ServiceDetail["category"],
      shortDescription: String(doc.shortDescription || ""),
      fullDescription: String(doc.fullDescription || ""),
      startingPrice: String(doc.startingPrice || ""),
      timeline: String(doc.timeline || ""),
      icon: String(doc.icon || "code") as ServiceIconName,
      technologies: Array.isArray(doc.technologies)
        ? doc.technologies.map(String)
        : [],
      deliverables: Array.isArray(doc.deliverables)
        ? doc.deliverables.map(String)
        : [],
      useCases: Array.isArray(doc.useCases) ? doc.useCases.map(String) : [],
    };
  } catch {
    return getServiceBySlug(slug);
  }
}

export async function getTechnologiesData(): Promise<TechStackItem[]> {
  "use cache";
  if (!isFirebaseConfigured()) return TECH_STACK_ITEMS;

  try {
    const q = query(
      collection(firestoreDb, COLLECTIONS.TECHNOLOGIES),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return TECH_STACK_ITEMS;

    return snapshot.docs.map((item) => {
      const doc = item.data();
      return {
        id: item.id,
        name: String(doc.name || ""),
        category: doc.category as TechStackItem["category"],
        shortCode: String(doc.shortCode || "TC"),
        description: String(doc.description || ""),
        proficiency: Number(doc.proficiency || 90),
        level: (doc.level || "Production") as TechStackItem["level"],
      };
    });
  } catch {
    return TECH_STACK_ITEMS;
  }
}

export async function getTestimonialsData(): Promise<ClientReviewItem[]> {
  "use cache";
  if (!isFirebaseConfigured()) return CLIENT_REVIEWS;

  try {
    const q = query(
      collection(firestoreDb, COLLECTIONS.TESTIMONIALS),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return CLIENT_REVIEWS;

    return snapshot.docs.map((item) => {
      const doc = item.data();
      return {
        id: item.id,
        author: String(doc.author || ""),
        role: String(doc.role || ""),
        company: String(doc.company || ""),
        projectType: String(doc.projectType || "Web Platform"),
        rating: Number(doc.rating || 5),
        quote: String(doc.quote || ""),
        avatarUrl: String(doc.avatarUrl || "/team/avatar-1.svg"),
      };
    });
  } catch {
    return CLIENT_REVIEWS;
  }
}

export async function getTeamMembersData(): Promise<TeamMember[]> {
  "use cache";
  if (!isFirebaseConfigured()) return TEAM_MEMBERS;

  try {
    const q = query(
      collection(firestoreDb, COLLECTIONS.TEAM_MEMBERS),
      orderBy("order", "asc")
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return TEAM_MEMBERS;

    return snapshot.docs.map((item) => {
      const doc = item.data();
      return {
        id: item.id,
        name: String(doc.name || ""),
        role: String(doc.role || ""),
        bio: String(doc.bio || ""),
        avatarUrl: String(doc.avatarUrl || "/team/avatar-1.svg"),
        specialty: String(doc.specialty || ""),
      };
    });
  } catch {
    return TEAM_MEMBERS;
  }
}

export async function getBlogPostsData(): Promise<BlogPostRecord[]> {
  "use cache";
  if (!isFirebaseConfigured()) return [];

  try {
    const q = query(
      collection(firestoreDb, COLLECTIONS.BLOG_POSTS),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return [];

    return snapshot.docs.map((item) => {
      const doc = item.data();
      return {
        id: item.id,
        slug: String(doc.slug || item.id),
        title: String(doc.title || ""),
        category: String(doc.category || "Engineering"),
        author: String(doc.author || "DigiCraft Team"),
        excerpt: String(doc.excerpt || ""),
        content: String(doc.content || ""),
        coverImage: String(doc.coverImage || "/projects/project-ai.svg"),
        published: Boolean(doc.published ?? true),
      };
    });
  } catch {
    return [];
  }
}
