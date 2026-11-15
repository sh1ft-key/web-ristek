import JoinCTA from "@/components/JoinCTA";
import Reveal from "@/components/Reveal";
import GalleryArchives from "@/components/gallery/GalleryArchives";
import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryShowcase from "@/components/gallery/GalleryShowcase";

export default function GaleriPage() {
  return (
    <main className="overflow-x-hidden">
      <GalleryHero />
      <GalleryShowcase />
      <GalleryArchives />
      <Reveal>
        <JoinCTA />
      </Reveal>
    </main>
  );
}
