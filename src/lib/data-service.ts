import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { ProductModel } from "@/models/Product";
import { ProjectModel } from "@/models/Project";
import { ServiceModel } from "@/models/Service";
import { TeamMemberModel } from "@/models/TeamMember";
import { TestimonialModel } from "@/models/Testimonial";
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

export async function getProductsData(): Promise<ProductRecord[]> {
  if (!isDatabaseConfigured()) return PRODUCTS_LIST;

  try {
    await connectToDatabase();
    const docs = await ProductModel.find().sort({ createdAt: -1 }).lean();
    if (!docs.length) return PRODUCTS_LIST;
    return docs.map((doc) => ({
      _id: String(doc._id),
      slug: doc.slug,
      anchorId: doc.anchorId,
      name: doc.name,
      category: doc.category,
      tagline: doc.tagline,
      description: doc.description,
      status: doc.status,
      imageUrl: doc.imageUrl,
      externalUrl: doc.externalUrl,
      techStack: doc.techStack,
      features: doc.features,
    }));
  } catch {
    return PRODUCTS_LIST;
  }
}

export async function getProjectsData(): Promise<ProjectRecord[]> {
  if (!isDatabaseConfigured()) return PROJECTS_LIST;

  try {
    await connectToDatabase();
    const docs = await ProjectModel.find().sort({ createdAt: -1 }).lean();
    if (!docs.length) return PROJECTS_LIST;
    return docs.map((doc) => ({
      _id: String(doc._id),
      slug: doc.slug,
      title: doc.title,
      category: doc.category,
      client: doc.client,
      year: doc.year,
      summary: doc.summary,
      challenge: doc.challenge,
      solution: doc.solution,
      impact: doc.impact,
      imageUrl: doc.imageUrl,
      techStack: doc.techStack,
      liveUrl: doc.liveUrl,
      featured: doc.featured,
    }));
  } catch {
    return PROJECTS_LIST;
  }
}

export async function getProjectDetailBySlug(
  slug: string
): Promise<ProjectRecord | undefined> {
  if (!isDatabaseConfigured()) return getProjectBySlug(slug);

  try {
    await connectToDatabase();
    const doc = await ProjectModel.findOne({ slug }).lean();
    if (!doc) return getProjectBySlug(slug);
    return {
      _id: String(doc._id),
      slug: doc.slug,
      title: doc.title,
      category: doc.category,
      client: doc.client,
      year: doc.year,
      summary: doc.summary,
      challenge: doc.challenge,
      solution: doc.solution,
      impact: doc.impact,
      imageUrl: doc.imageUrl,
      techStack: doc.techStack,
      liveUrl: doc.liveUrl,
      featured: doc.featured,
    };
  } catch {
    return getProjectBySlug(slug);
  }
}

export async function getServicesData(): Promise<ServiceDetail[]> {
  if (!isDatabaseConfigured()) return SERVICES_LIST;

  try {
    await connectToDatabase();
    const docs = await ServiceModel.find().sort({ createdAt: 1 }).lean();
    if (!docs.length) return SERVICES_LIST;
    return docs.map((doc) => ({
      slug: doc.slug,
      anchorId: doc.anchorId,
      title: doc.title,
      category: doc.category,
      shortDescription: doc.shortDescription,
      fullDescription: doc.fullDescription,
      startingPrice: doc.startingPrice,
      timeline: doc.timeline,
      icon: doc.icon as ServiceIconName,
      technologies: doc.technologies,
      deliverables: doc.deliverables,
      useCases: doc.useCases,
    }));
  } catch {
    return SERVICES_LIST;
  }
}

export async function getServiceDetailBySlug(
  slug: string
): Promise<ServiceDetail | undefined> {
  if (!isDatabaseConfigured()) return getServiceBySlug(slug);

  try {
    await connectToDatabase();
    const doc = await ServiceModel.findOne({ slug }).lean();
    if (!doc) return getServiceBySlug(slug);
    return {
      slug: doc.slug,
      anchorId: doc.anchorId,
      title: doc.title,
      category: doc.category,
      shortDescription: doc.shortDescription,
      fullDescription: doc.fullDescription,
      startingPrice: doc.startingPrice,
      timeline: doc.timeline,
      icon: doc.icon as ServiceIconName,
      technologies: doc.technologies,
      deliverables: doc.deliverables,
      useCases: doc.useCases,
    };
  } catch {
    return getServiceBySlug(slug);
  }
}

export async function getTestimonialsData(): Promise<ClientReviewItem[]> {
  if (!isDatabaseConfigured()) return CLIENT_REVIEWS;

  try {
    await connectToDatabase();
    const docs = await TestimonialModel.find().sort({ createdAt: -1 }).lean();
    if (!docs.length) return CLIENT_REVIEWS;
    return docs.map((doc) => ({
      id: String(doc._id),
      author: doc.author,
      role: doc.role,
      company: doc.company,
      projectType: doc.projectType,
      rating: doc.rating,
      quote: doc.quote,
      avatarUrl: doc.avatarUrl,
    }));
  } catch {
    return CLIENT_REVIEWS;
  }
}

export async function getTeamMembersData(): Promise<TeamMember[]> {
  if (!isDatabaseConfigured()) return TEAM_MEMBERS;

  try {
    await connectToDatabase();
    const docs = await TeamMemberModel.find()
      .sort({ order: 1, createdAt: 1 })
      .lean();
    if (!docs.length) return TEAM_MEMBERS;
    return docs.map((doc) => ({
      id: String(doc._id),
      name: doc.name,
      role: doc.role,
      bio: doc.bio,
      avatarUrl: doc.avatarUrl,
      specialty: doc.specialty,
    }));
  } catch {
    return TEAM_MEMBERS;
  }
}
