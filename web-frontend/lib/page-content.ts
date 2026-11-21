import { prisma } from "@/lib/prisma";

export type PageContent = Record<string, string>;

export async function getPageContent(page: string): Promise<PageContent> {
  const rawData = await prisma.pageContent.findMany({
    where: page === "Global" ? { page: "Global" } : { page: { in: [page, "Global"] } },
  });

  const content = rawData.reduce<PageContent>((acc, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});

  if (page !== "Global") {
    const configRows = await prisma.siteConfig.findMany();
    for (const item of configRows) {
      content[item.key] = item.value;
    }
  }

  return content;
}

export async function getSiteConfig(): Promise<Record<string, string>> {
  const rows = await prisma.siteConfig.findMany();
  return rows.reduce<Record<string, string>>((acc, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});
}
