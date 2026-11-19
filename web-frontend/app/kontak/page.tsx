import ContactPageClient from "@/app/kontak/ContactPageClient";
import { getPageContent } from "@/lib/page-content";

export default async function KontakPage() {
  const content = await getPageContent("Kontak");

  return <ContactPageClient content={content} />;
}
