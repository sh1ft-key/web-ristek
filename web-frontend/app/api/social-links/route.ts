import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  return NextResponse.json(await prisma.socialLink.findMany({ orderBy: { createdAt: "asc" } }));
}

export async function POST(req: Request) {
  const body = await req.json();
  const social = await prisma.socialLink.create({
    data: {
      label: body.label,
      footerLabel: body.footerLabel || null,
      url: body.url,
      icon: body.icon || "link",
      variant: body.variant || null,
      description: body.description || null,
    },
  });
  return NextResponse.json(social, { status: 201 });
}
