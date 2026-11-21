import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();
  const photo = await prisma.galleryPhoto.update({
    where: { id },
    data: {
      code: body.code.trim(),
      title: body.title.trim(),
      category: body.category.trim(),
      date: body.date.trim(),
      caption: body.caption.trim(),
      image: body.image?.trim() || null,
      previewAspect: body.previewAspect?.trim() || "aspect-[4/3]",
    },
  });
  return NextResponse.json(photo);
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await prisma.galleryPhoto.delete({ where: { id } });
  return NextResponse.json({ message: "Foto berhasil dihapus" });
}
