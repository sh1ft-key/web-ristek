import HomeHero from "@/components/HomeHero";
import HomeVideoProfile from "@/components/HomeVideoProfile";
import JoinCTA from "@/components/JoinCTA";
import LatestPrograms from "@/components/LatestPrograms";
import Reveal from "@/components/Reveal";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <HomeHero />
      <HomeVideoProfile />
      <LatestPrograms />
      <Reveal>
        <JoinCTA />
      </Reveal>
    </main>
  );
}
