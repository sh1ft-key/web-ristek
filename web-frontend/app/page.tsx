import HomeHero from "@/components/HomeHero";
import HomeVideoProfile from "@/components/HomeVideoProfile";
import JoinCTA from "@/components/JoinCTA";
import LatestPrograms from "@/components/LatestPrograms";
import Reveal from "@/components/Reveal";
import { getPageContent } from "@/lib/page-content";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";

export const instant = false;

export default async function HomePage() {
  await connection();
  const [content, photoRows, programRows] = await Promise.all([
    getPageContent("Beranda"),
    prisma.galleryPhoto.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.program.findMany({
      orderBy: [{ number: "asc" }, { createdAt: "desc" }],
      take: 5,
    }),
  ]);

  const heroCards = photoRows.map((photo) => ({
    id: photo.id,
    code: photo.code,
    tag: photo.category,
    title: photo.title,
    desc: photo.caption,
    image: photo.image ?? undefined,
  }));

  const latestPrograms = programRows.map((program) => ({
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

  return (
    <main className="overflow-x-hidden">
      <HomeHero content={content} cards={heroCards} />
      <HomeVideoProfile content={content} />
      <LatestPrograms content={content} programs={latestPrograms} />
      <Reveal>
        <JoinCTA content={content} />
      </Reveal>
    </main>
  );
}
