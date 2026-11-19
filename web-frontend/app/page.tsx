import HomeHero from "@/components/HomeHero";
import HomeVideoProfile from "@/components/HomeVideoProfile";
import JoinCTA from "@/components/JoinCTA";
import LatestPrograms from "@/components/LatestPrograms";
import Reveal from "@/components/Reveal";
import { getPageContent } from "@/lib/page-content";

export default async function HomePage() {
  const content = await getPageContent("Beranda");

  return (
    <main className="overflow-x-hidden">
      <HomeHero content={content} />
      <HomeVideoProfile content={content} />
      <LatestPrograms content={content} />
      <Reveal>
        <JoinCTA content={content} />
      </Reveal>
    </main>
  );
}
