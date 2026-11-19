import JoinCTA from "@/components/JoinCTA";
import Reveal from "@/components/Reveal";
import AboutHero from "@/components/about/AboutHero";
import CabinetVisionMission from "@/components/about/CabinetVisionMission";
import DepartmentsSection from "@/components/about/DepartmentsSection";
import LeadershipStructure from "@/components/about/LeadershipStructure";

export default function TentangPage() {
  return (
    <main className="overflow-x-hidden">
      <AboutHero />
      <CabinetVisionMission />
      <LeadershipStructure />
      <DepartmentsSection />
      <Reveal>
        <JoinCTA />
      </Reveal>
    </main>
  );
}
