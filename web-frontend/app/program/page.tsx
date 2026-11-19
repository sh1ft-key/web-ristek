import JoinCTA from "@/components/JoinCTA";
import Reveal from "@/components/Reveal";
import ProgramAgenda from "@/components/program/ProgramAgenda";
import ProgramCatalog from "@/components/program/ProgramCatalog";
import ProgramHero from "@/components/program/ProgramHero";
import { getPageContent } from "@/lib/page-content";

export default async function ProgramPage() {
  const content = await getPageContent("Program");

  return (
    <main className="overflow-x-hidden">
      <ProgramHero content={content} />
      <ProgramCatalog content={content} />
      <ProgramAgenda content={content} />
      <Reveal>
        <JoinCTA content={content} />
      </Reveal>
    </main>
  );
}
