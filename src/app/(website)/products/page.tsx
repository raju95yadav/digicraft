import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ProductsExplorer } from "@/components/products/ProductsExplorer";
import { ProductsHero } from "@/components/products/ProductsHero";
import { PRODUCTS_LIST } from "@/utils/products-data";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore DigiCraft's proprietary software products including Pixel, Excela, CloudPulse Monitor, and CraftUI Kit.",
};

export default function ProductsPage() {
  return (
    <>
      <ProductsHero />
      <ProductsExplorer products={PRODUCTS_LIST} />
      <ContactCTA />
    </>
  );
}
