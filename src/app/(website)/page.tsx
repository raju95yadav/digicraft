import { ContactCTA } from "@/components/home/ContactCTA";
import { Hero } from "@/components/home/Hero";
import { Products } from "@/components/home/Products";
import { Projects } from "@/components/home/Projects";
import { Services } from "@/components/home/Services";
import { TechStack } from "@/components/home/TechStack";
import { Testimonials } from "@/components/home/Testimonials";
import { createPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/utils/constants";

export const metadata = createPageMetadata({
  title: SITE_CONFIG.tagline,
  description: SITE_CONFIG.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <TechStack />
      <Products />
      <Projects />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
