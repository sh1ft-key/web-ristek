import JoinCTA from "@/components/JoinCTA";
import Reveal from "@/components/Reveal";
import ProgramAgenda from "@/components/program/ProgramAgenda";
import ProgramCatalog from "@/components/program/ProgramCatalog";
import ProgramHero from "@/components/program/ProgramHero";

export default function ProgramPage() {
  return (
    <main className="overflow-x-hidden">
      <ProgramHero />
      <ProgramCatalog />
      <ProgramAgenda />
      <Reveal>
        <JoinCTA />
      </Reveal>
    </main>
  );
}
