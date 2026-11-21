import JoinCTA from "@/components/JoinCTA";
import Reveal from "@/components/Reveal";
import AboutHero from "@/components/about/AboutHero";
import CabinetVisionMission from "@/components/about/CabinetVisionMission";
import DepartmentsSection from "@/components/about/DepartmentsSection";
import LeadershipStructure from "@/components/about/LeadershipStructure";
import { getPageContent } from "@/lib/page-content";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";

export default async function TentangPage() {
  await connection();
  const [content, cabinet, management, departments] = await Promise.all([
    getPageContent("Tentang"),
    prisma.cabinet.findUnique({
      where: { id: "main" },
      include: { missions: { orderBy: { sortOrder: "asc" } } },
    }),
    prisma.management.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
    prisma.department.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: { staffMembers: { orderBy: { sortOrder: "asc" } } },
    }),
  ]);

  return (
    <main className="overflow-x-hidden">
      <AboutHero content={content} />
      {cabinet && <CabinetVisionMission content={content} cabinet={cabinet} />}
      <LeadershipStructure content={content} management={management} />
      <DepartmentsSection
        content={content}
        departments={departments.map((department) => ({
          ...department,
          staff: department.staffMembers.map(({ role, name, image }) => ({
            role,
            name,
            image,
          })),
        }))}
      />
      <Reveal>
        <JoinCTA content={content} />
      </Reveal>
    </main>
  );
}
