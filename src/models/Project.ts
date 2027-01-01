import mongoose, { Schema, type Model } from "mongoose";

export interface IProject {
  slug: string;
  title: string;
  category: "Fintech" | "AI & SaaS" | "E-Commerce" | "Cloud & DevOps" | "EdTech";
  client: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
  imageUrl: string;
  techStack: string[];
  liveUrl: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Fintech", "AI & SaaS", "E-Commerce", "Cloud & DevOps", "EdTech"],
    },
    client: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    challenge: { type: String, required: true, trim: true },
    solution: { type: String, required: true, trim: true },
    impact: { type: [String], default: [] },
    imageUrl: { type: String, required: true, trim: true },
    techStack: { type: [String], default: [] },
    liveUrl: { type: String, required: true, trim: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ProjectModel: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);
