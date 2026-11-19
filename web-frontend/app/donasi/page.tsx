import DonasiPageClient from "@/app/donasi/DonasiPageClient";
import { getPageContent } from "@/lib/page-content";

export default async function DonasiPage() {
  const content = await getPageContent("Donasi");

  return <DonasiPageClient content={content} />;
}
