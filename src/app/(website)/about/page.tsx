import { AboutHero } from "@/components/about/AboutHero";
import { ClientSatisfaction } from "@/components/about/ClientSatisfaction";
import { CompanyTimeline } from "@/components/about/CompanyTimeline";
import { GoalsValues } from "@/components/about/GoalsValues";
import { MissionVision } from "@/components/about/MissionVision";
import { TeamSection } from "@/components/about/TeamSection";
import { ContactCTA } from "@/components/home/ContactCTA";
import { getTeamMembersData } from "@/lib/data-service";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about DigiCraft's mission, vision, engineering values, timeline, and team.",
  path: "/about",
});

export default async function AboutPage() {
  const members = await getTeamMembersData();

  return (
    <>
      <AboutHero />
      <MissionVision />
      <GoalsValues />
      <CompanyTimeline />
      <TeamSection members={members} />
      <ClientSatisfaction />
      <ContactCTA />
    </>
  );
}
