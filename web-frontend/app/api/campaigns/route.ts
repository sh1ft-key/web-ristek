import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  return NextResponse.json(await prisma.campaign.findMany({ orderBy: { createdAt: "desc" } }));
}

export async function POST(req: Request) {
  const body = await req.json();
  const target = Number(body.target);
  const collected = Number(body.collected || 0);
  if (!body.title?.trim() || !body.category?.trim() || !body.deadline?.trim() || !body.description?.trim() || !Number.isFinite(target)) {
    return NextResponse.json({ error: "Field wajib belum lengkap" }, { status: 400 });
  }
  const progress = target > 0 ? Math.min(100, Math.round((collected / target) * 100)) : 0;
  const campaign = await prisma.campaign.create({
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
  return NextResponse.json(campaign, { status: 201 });
}
