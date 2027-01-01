import { createCollectionHandlers } from "@/lib/crud-route";
import { serviceSchema } from "@/lib/validators";
import { ServiceModel } from "@/models/Service";

export const { GET, POST } = createCollectionHandlers(
  ServiceModel,
  serviceSchema
);
