import mongoose, { Schema, type Model } from "mongoose";

export interface IProduct {
  slug: string;
  anchorId?: string;
  name: string;
  category: "Design Systems" | "AI & Automation" | "Observability" | "Developer Tools";
  tagline: string;
  description: string;
  status: "Live" | "Beta" | "Coming Soon";
  imageUrl: string;
  externalUrl: string;
  techStack: string[];
  features: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    anchorId: { type: String, trim: true },
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Design Systems", "AI & Automation", "Observability", "Developer Tools"],
    },
    tagline: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    status: {
      type: String,
      required: true,
      enum: ["Live", "Beta", "Coming Soon"],
      default: "Live",
    },
    imageUrl: { type: String, required: true, trim: true },
    externalUrl: { type: String, required: true, trim: true },
    techStack: { type: [String], default: [] },
    features: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const ProductModel: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
