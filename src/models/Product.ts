import type { ProductItem } from "@/types";

export interface ProductDocument extends ProductItem {
  createdAt: Date;
  updatedAt: Date;
}

export const PRODUCT_COLLECTION = "products";
