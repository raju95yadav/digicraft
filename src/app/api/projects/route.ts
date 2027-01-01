import { createCollectionHandlers } from "@/lib/crud-route";
import { projectSchema } from "@/lib/validators";
import { ProjectModel } from "@/models/Project";

export const { GET, POST } = createCollectionHandlers(
  ProjectModel,
  projectSchema
);
