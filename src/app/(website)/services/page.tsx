import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { ServicesHero } from "@/components/services/ServicesHero";
import { WhyChooseUs } from "@/components/services/WhyChooseUs";
import { WorkProcess } from "@/components/services/WorkProcess";
import { getServicesData } from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore DigiCraft's full-cycle digital engineering services: Web, Mobile, AI/ML, UI/UX, E-Commerce, Cloud, DevOps, Digital Marketing, SaaS, API, and LMS development.",
};

export default async function ServicesPage() {
  const services = await getServicesData();

  return (
    <>
      <ServicesHero />
      <ServicesGrid services={services} />
      <WorkProcess />
      <WhyChooseUs />
      <ContactCTA />
    </>
  );
}
