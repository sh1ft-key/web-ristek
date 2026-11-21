import JoinCTA from "@/components/JoinCTA";
import Reveal from "@/components/Reveal";
import ProgramAgenda from "@/components/program/ProgramAgenda";
import ProgramCatalog from "@/components/program/ProgramCatalog";
import ProgramHero from "@/components/program/ProgramHero";
import { getPageContent, getSiteConfig } from "@/lib/page-content";
import { prisma } from "@/lib/prisma";
import type { AgendaItem, ProgramItem } from "@/data/ristek-data";
import { connection } from "next/server";

export default async function ProgramPage() {
  await connection();
  const [content, siteConfig] = await Promise.all([
    getPageContent("Program"),
    getSiteConfig(),
  ]);
  let programs: ProgramItem[] = [];
  let agendas: AgendaItem[] = [];

  try {
    const [programRows, agendaRows] = await Promise.all([
      prisma.program.findMany({ orderBy: [{ number: "asc" }, { createdAt: "desc" }] }),
      prisma.agenda.findMany({ orderBy: { createdAt: "desc" } }),
    ]);

    programs = programRows.map((program) => ({
      id: program.id,
      number: program.number,
      title: program.title,
      fullName: program.fullName ?? "",
      department: program.department,
      summary: program.summary,
      details: program.details,
      highlightTag: program.highlightTag,
      image: program.image,
    }));

    agendas = agendaRows.map((agenda) => ({
      id: agenda.id,
      dateNumber: agenda.dateNumber,
      monthLabel: agenda.monthLabel,
      title: agenda.title,
      category: agenda.category,
      locationNote: agenda.locationNote,
      edition: agenda.edition ?? "",
    }));
  } catch (error) {
    console.error("Gagal mengambil program dan agenda dari database:", error);
  }

  return (
    <main className="overflow-x-hidden">
      <ProgramHero content={content} />
      <ProgramCatalog
        content={content}
        programs={programs}
        mosqueBase={siteConfig.mosqueBase}
      />
      <ProgramAgenda content={content} agendas={agendas} />
      <Reveal>
        <JoinCTA content={content} />
      </Reveal>
    </main>
  );
}
