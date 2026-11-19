import JoinCTA from "@/components/JoinCTA";
import Reveal from "@/components/Reveal";
import GalleryArchives from "@/components/gallery/GalleryArchives";
import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryShowcase from "@/components/gallery/GalleryShowcase";
import { getPageContent } from "@/lib/page-content";

export default async function GaleriPage() {
  const content = await getPageContent("Galeri");

  return (
    <main className="overflow-x-hidden">
      <GalleryHero content={content} />
      <GalleryShowcase content={content} />
      <GalleryArchives content={content} />
      <Reveal>
        <JoinCTA content={content} />
      </Reveal>
    </main>
  );
}
