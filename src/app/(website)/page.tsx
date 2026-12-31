import { ContactCTA } from "@/components/home/ContactCTA";
import { Hero } from "@/components/home/Hero";
import { Products } from "@/components/home/Products";
import { Projects } from "@/components/home/Projects";
import { Services } from "@/components/home/Services";
import { TechStack } from "@/components/home/TechStack";
import { Testimonials } from "@/components/home/Testimonials";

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
