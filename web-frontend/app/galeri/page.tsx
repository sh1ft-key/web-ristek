import JoinCTA from "@/components/JoinCTA";
import Reveal from "@/components/Reveal";
import GalleryArchives from "@/components/gallery/GalleryArchives";
import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryShowcase from "@/components/gallery/GalleryShowcase";
import { getPageContent } from "@/lib/page-content";
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";

export default async function GaleriPage() {
  await connection();
  const content = await getPageContent("Galeri");
  const [photoRows, archiveRows] = await Promise.all([
    prisma.galleryPhoto.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.driveArchive.findMany({ orderBy: { year: "desc" } }),
  ]);
  const photos = photoRows.map((photo) => ({
    code: photo.code,
    title: photo.title,
    category: photo.category,
    date: photo.date,
    caption: photo.caption,
    image: photo.image ?? undefined,
    previewAspect: photo.previewAspect,
  }));
  const archives = archiveRows.map((archive) => ({
    id: archive.id,
    year: archive.year,
    cabinetName: archive.cabinetName,
    type: archive.type,
    description: archive.description,
    link: archive.link,
  }));

  return (
    <main className="overflow-x-hidden">
      <GalleryHero content={content} />
      <GalleryShowcase content={content} photos={photos} />
      <GalleryArchives content={content} archives={archives} />
      <Reveal>
        <JoinCTA content={content} />
      </Reveal>
    </main>
  );
}
