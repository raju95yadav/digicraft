import { ContactCTA } from "@/components/home/ContactCTA";
import { Hero } from "@/components/home/Hero";
import { Products } from "@/components/home/Products";
import { Projects } from "@/components/home/Projects";
import { Services } from "@/components/home/Services";
import { TechStack } from "@/components/home/TechStack";
import { Testimonials } from "@/components/home/Testimonials";
import {
  getProductsData,
  getProjectsData,
  getServicesData,
  getTechnologiesData,
  getTestimonialsData,
} from "@/lib/data-service";
import { createPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/utils/constants";

export const metadata = createPageMetadata({
  title: SITE_CONFIG.tagline,
  description: SITE_CONFIG.description,
  path: "/",
});

export default async function HomePage() {
  const [services, technologies, products, projects, testimonials] =
    await Promise.all([
      getServicesData(),
      getTechnologiesData(),
      getProductsData(),
      getProjectsData(),
      getTestimonialsData(),
    ]);

  return (
    <>
      <Hero />
      <Services services={services} />
      <TechStack technologies={technologies} />
      <Products products={products} />
      <Projects projects={projects} />
      <Testimonials testimonials={testimonials} />
      <ContactCTA />
    </>
  );
}
