import mongoose, { Schema, type Model } from "mongoose";

export interface IService {
  slug: string;
  anchorId?: string;
  title: string;
  category: "Engineering" | "AI & Cloud" | "Design & Growth" | "Platforms";
  shortDescription: string;
  fullDescription: string;
  startingPrice: string;
  timeline: string;
  icon: string;
  technologies: string[];
  deliverables: string[];
  useCases: string[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    anchorId: { type: String, trim: true },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Engineering", "AI & Cloud", "Design & Growth", "Platforms"],
    },
    shortDescription: { type: String, required: true, trim: true },
    fullDescription: { type: String, required: true, trim: true },
    startingPrice: { type: String, required: true, trim: true },
    timeline: { type: String, required: true, trim: true },
    icon: { type: String, required: true, default: "code" },
    technologies: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    useCases: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ServiceModel: Model<IService> =
  mongoose.models.Service || mongoose.model<IService>("Service", ServiceSchema);
