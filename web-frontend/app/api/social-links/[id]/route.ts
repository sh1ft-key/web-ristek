import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();
  const social = await prisma.socialLink.update({
    where: { id },
    data: {
      label: body.label,
      footerLabel: body.footerLabel || null,
      url: body.url,
      icon: body.icon || "link",
      variant: body.variant || null,
      description: body.description || null,
    },
  });
  return NextResponse.json(social);
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await prisma.socialLink.delete({ where: { id } });
  return NextResponse.json({ message: "Sosial media berhasil dihapus" });
}
