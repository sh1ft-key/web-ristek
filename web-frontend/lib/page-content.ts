import { prisma } from "@/lib/prisma";

export type PageContent = Record<string, string>;

export async function getPageContent(page: string): Promise<PageContent> {
  const rawData = await prisma.pageContent.findMany({
    where: { page },
  });

  return rawData.reduce<PageContent>((acc, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});
}
