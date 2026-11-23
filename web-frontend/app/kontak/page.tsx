import ContactPageClient from "@/app/kontak/ContactPageClient";
import { getPageContent } from "@/lib/page-content";
import { prisma } from "@/lib/prisma";
import { getContactServiceUrl } from "@/lib/contact-service-url";
import { connection } from "next/server";

export default async function KontakPage() {
  await connection();
  const content = await getPageContent("Kontak");
  const [configRows, socialLinks, contactServices] = await Promise.all([
    prisma.siteConfig.findMany(),
    prisma.socialLink.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.contactService.findMany({ orderBy: { createdAt: "asc" } }),
  ]);
  const siteConfig = configRows.reduce<Record<string, string>>((result, item) => {
    result[item.key] = item.value;
    return result;
  }, {});

  return (
    <ContactPageClient
      content={content}
      siteConfig={siteConfig}
      socialLinks={socialLinks.map((social) => ({
        id: social.id,
        label: social.label,
        footerLabel: social.footerLabel ?? undefined,
        url: social.url,
        icon: social.icon as "instagram" | "youtube" | "tiktok" | "link",
        variant: social.variant as "instagram" | "youtube" | undefined,
        description: social.description ?? undefined,
      }))}
      contactServices={contactServices.map((service) => ({
        id: service.id,
        title: service.title,
        department: service.department,
        description: service.description,
        icon: service.icon,
        url: getContactServiceUrl(service),
      }))}
    />
  );
}
