import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();
  const target = Number(body.target);
  const collected = Number(body.collected || 0);
  const progress = target > 0 ? Math.min(100, Math.round((collected / target) * 100)) : 0;
  const campaign = await prisma.campaign.update({
    where: { id },
    data: {
      title: body.title.trim(),
      category: body.category.trim(),
      target,
      collected,
      progress,
      deadline: body.deadline.trim(),
      image: body.image?.trim() || null,
      description: body.description.trim(),
      isActive: body.isActive !== false,
    },
  });
  return NextResponse.json(campaign);
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await prisma.campaign.delete({ where: { id } });
  return NextResponse.json({ message: "Kampanye berhasil dihapus" });
}
