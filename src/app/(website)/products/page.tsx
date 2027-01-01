import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ProductsExplorer } from "@/components/products/ProductsExplorer";
import { ProductsHero } from "@/components/products/ProductsHero";
import { getProductsData } from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore DigiCraft's proprietary software products including Pixel, Excela, CloudPulse Monitor, and CraftUI Kit.",
};

export default async function ProductsPage() {
  const products = await getProductsData();

  return (
    <>
      <ProductsHero />
      <ProductsExplorer products={products} />
      <ContactCTA />
    </>
  );
}
