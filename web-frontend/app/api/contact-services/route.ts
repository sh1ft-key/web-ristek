import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  return NextResponse.json(await prisma.contactService.findMany({ orderBy: { createdAt: "asc" } }));
}

export async function POST(req: Request) {
  const body = await req.json();
  const service = await prisma.contactService.create({
    data: {
      title: body.title,
      department: body.department,
      description: body.description,
      icon: body.icon || "briefcase",
      waNumber: body.waNumber,
      waMessage: body.waMessage,
    },
  });
  return NextResponse.json(service, { status: 201 });
}
