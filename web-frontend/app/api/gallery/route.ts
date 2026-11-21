import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const photos = await prisma.galleryPhoto.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(photos);
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.code?.trim() || !body.title?.trim() || !body.category?.trim() || !body.date?.trim() || !body.caption?.trim()) {
    return NextResponse.json({ error: "Field bertanda * wajib diisi" }, { status: 400 });
  }
  const photo = await prisma.galleryPhoto.create({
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
  return NextResponse.json(photo, { status: 201 });
}
