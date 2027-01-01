import { createItemHandlers } from "@/lib/crud-route";
import { productSchema } from "@/lib/validators";
import { ProductModel } from "@/models/Product";

export const { GET, PATCH, DELETE } = createItemHandlers(
  ProductModel,
  productSchema
);
