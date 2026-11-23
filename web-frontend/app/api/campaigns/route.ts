import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  return NextResponse.json(
    await prisma.campaign.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        image: true,
        description: true,
        isActive: true,
      },
    })
  );
}

export async function POST(req: Request) {
  const body = await req.json();
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  if (!title || !description) {
    return NextResponse.json({ error: "Field wajib belum lengkap" }, { status: 400 });
  }
  const campaign = await prisma.campaign.create({
    data: {
      title,
      category: "",
      target: 0,
      collected: 0,
      progress: 0,
      deadline: "",
      image: body.image?.trim() || null,
      description,
      isActive: body.isActive !== false,
    },
    select: {
      id: true,
      title: true,
      image: true,
      description: true,
      isActive: true,
    },
  });
  return NextResponse.json(campaign, { status: 201 });
}
