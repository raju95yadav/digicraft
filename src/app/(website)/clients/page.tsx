import type { Metadata } from "next";
import { ClientLogos } from "@/components/clients/ClientLogos";
import { ClientProfiles } from "@/components/clients/ClientProfiles";
import { ClientReviews } from "@/components/clients/ClientReviews";
import { ClientsHero } from "@/components/clients/ClientsHero";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Explore sample client partnerships, profiles, logos, and testimonial review cards at DigiCraft.",
};

export default function ClientsPage() {
  return (
    <>
      <ClientsHero />
      <ClientLogos />
      <ClientProfiles />
      <ClientReviews />
      <ContactCTA />
    </>
  );
}
