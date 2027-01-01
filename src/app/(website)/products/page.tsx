import { ContactCTA } from "@/components/home/ContactCTA";
import { ProductsExplorer } from "@/components/products/ProductsExplorer";
import { ProductsHero } from "@/components/products/ProductsHero";
import { getProductsData } from "@/lib/data-service";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Products",
  description:
    "Explore DigiCraft's proprietary software products including Pixel, Excela, CloudPulse Monitor, and CraftUI Kit.",
  path: "/products",
});

export default async function ProductsPage() {
  const products = await getProductsData();
  const liveCount = products.filter((p) => p.status === "Live").length;

  return (
    <>
      <ProductsHero totalCount={products.length} liveCount={liveCount} />
      <ProductsExplorer products={products} />
      <ContactCTA />
    </>
  );
}
