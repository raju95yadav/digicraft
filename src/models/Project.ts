import type { ProjectItem } from "@/types";

export interface ProjectDocument extends ProjectItem {
  createdAt: Date;
  updatedAt: Date;
}

export const PROJECT_COLLECTION = "projects";
