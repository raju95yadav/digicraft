import mongoose, { Schema, type Model } from "mongoose";

export interface ITestimonial {
  author: string;
  role: string;
  company: string;
  projectType: string;
  quote: string;
  avatarUrl: string;
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    author: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    projectType: { type: String, required: true, default: "Web Platform", trim: true },
    quote: { type: String, required: true, trim: true },
    avatarUrl: { type: String, required: true, default: "/team/avatar-1.svg", trim: true },
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
  },
  { timestamps: true }
);

export const TestimonialModel: Model<ITestimonial> =
  mongoose.models.Testimonial ||
  mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);
