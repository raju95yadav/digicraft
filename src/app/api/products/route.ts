import { createCollectionHandlers } from "@/lib/crud-route";
import { productSchema } from "@/lib/validators";
import { ProductModel } from "@/models/Product";

export const { GET, POST } = createCollectionHandlers(
  ProductModel,
  productSchema
);
