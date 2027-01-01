import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";
import { getServiceDetailBySlug, getServicesData } from "@/lib/data-service";
import { createPageMetadata } from "@/lib/seo";
import { SERVICES_LIST } from "@/utils/services-data";

export function generateStaticParams() {
  return SERVICES_LIST.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceDetailBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return createPageMetadata({
    title: service.title,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const [service, allServices] = await Promise.all([
    getServiceDetailBySlug(slug),
    getServicesData(),
  ]);

  if (!service) {
    notFound();
  }

  const relatedServices = allServices
    .filter(
      (item) => item.slug !== service.slug && item.category === service.category
    )
    .slice(0, 3);

  return (
    <>
      <ServiceDetailView
        service={service}
        relatedServices={relatedServices}
      />
      <ContactCTA />
    </>
  );
}
