import DonasiPageClient from "@/app/donasi/DonasiPageClient";
import { getPageContent } from "@/lib/page-content";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";

export const instant = false;

export default async function DonasiPage() {
  await connection();
  const content = await getPageContent("Donasi");
  const campaigns = await prisma.campaign.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <DonasiPageClient
      content={content}
      campaigns={campaigns.map((campaign) => ({
        id: campaign.id,
        title: campaign.title,
        category: campaign.category,
        target: campaign.target,
        collected: campaign.collected,
        progress: campaign.progress,
        deadline: campaign.deadline,
        image: campaign.image ?? "",
        description: campaign.description,
      }))}
    />
  );
}
