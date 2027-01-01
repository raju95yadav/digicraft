import { ClientLogos } from "@/components/clients/ClientLogos";
import { ClientReviews } from "@/components/clients/ClientReviews";
import { ClientsHero } from "@/components/clients/ClientsHero";
import { ContactCTA } from "@/components/home/ContactCTA";
import { getTestimonialsData } from "@/lib/data-service";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Clients",
  description:
    "Explore client partnerships, logos, and verified testimonial review cards at DigiCraft.",
  path: "/clients",
});

export default async function ClientsPage() {
  const reviews = await getTestimonialsData();
  const companyCount = new Set(reviews.map((item) => item.company)).size;

  return (
    <>
      <ClientsHero reviewCount={reviews.length} companyCount={companyCount} />
      <ClientLogos reviews={reviews} />
      <ClientReviews reviews={reviews} />
      <ContactCTA />
    </>
  );
}
