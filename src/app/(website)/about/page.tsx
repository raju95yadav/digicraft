import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { ClientSatisfaction } from "@/components/about/ClientSatisfaction";
import { CompanyTimeline } from "@/components/about/CompanyTimeline";
import { GoalsValues } from "@/components/about/GoalsValues";
import { MissionVision } from "@/components/about/MissionVision";
import { TeamSection } from "@/components/about/TeamSection";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about DigiCraft's mission, vision, engineering values, timeline, and team.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <GoalsValues />
      <CompanyTimeline />
      <TeamSection />
      <ClientSatisfaction />
      <ContactCTA />
    </>
  );
}
