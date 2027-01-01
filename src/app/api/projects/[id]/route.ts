import { createItemHandlers } from "@/lib/crud-route";
import { projectSchema } from "@/lib/validators";
import { ProjectModel } from "@/models/Project";

export const { GET, PATCH, DELETE } = createItemHandlers(
  ProjectModel,
  projectSchema
);
