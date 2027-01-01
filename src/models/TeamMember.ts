import mongoose, { Schema, type Model } from "mongoose";

export interface ITeamMember {
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
  specialty: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const TeamMemberSchema = new Schema<ITeamMember>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    bio: { type: String, required: true, trim: true },
    avatarUrl: { type: String, required: true, default: "/team/avatar-1.svg", trim: true },
    specialty: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const TeamMemberModel: Model<ITeamMember> =
  mongoose.models.TeamMember ||
  mongoose.model<ITeamMember>("TeamMember", TeamMemberSchema);
