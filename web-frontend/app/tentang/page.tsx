import JoinCTA from "@/components/JoinCTA";
import Reveal from "@/components/Reveal";
import AboutHero from "@/components/about/AboutHero";
import CabinetVisionMission from "@/components/about/CabinetVisionMission";
import DepartmentsSection from "@/components/about/DepartmentsSection";
import LeadershipStructure from "@/components/about/LeadershipStructure";
import { getPageContent } from "@/lib/page-content";

export default async function TentangPage() {
  const content = await getPageContent("Tentang");

  return (
    <main className="overflow-x-hidden">
      <AboutHero content={content} />
      <CabinetVisionMission content={content} />
      <LeadershipStructure content={content} />
      <DepartmentsSection content={content} />
      <Reveal>
        <JoinCTA content={content} />
      </Reveal>
    </main>
  );
}
