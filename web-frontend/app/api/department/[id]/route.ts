import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = { params: Promise<{ id: string }> };

function parseStaffMembers(value: unknown) {
  if (!Array.isArray(value)) return null;

  const members: {
    role: string;
    name: string;
    image: string | null;
    sortOrder: number;
  }[] = [];
  for (const [sortOrder, entry] of value.entries()) {
    if (typeof entry !== "object" || entry === null) return null;
    const member = entry as Record<string, unknown>;
    const role = typeof member.role === "string" ? member.role.trim() : "";
    const name = typeof member.name === "string" ? member.name.trim() : "";
    const image =
      member.image === undefined || member.image === null
        ? null
        : typeof member.image === "string"
          ? member.image.trim() || null
          : undefined;
    if (!role || !name || image === undefined) return null;
    members.push({ role, name, image, sortOrder });
  }
  return members;
}

export async function PUT(req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const alias = typeof body.alias === "string" ? body.alias.trim() : "";
    if (!name || !alias) {
      return NextResponse.json(
        { error: "Nama dan alias departemen wajib diisi" },
        { status: 400 }
      );
    }

    const staffMembers =
      body.staffMembers === undefined
        ? undefined
        : parseStaffMembers(body.staffMembers);
    if (staffMembers === null) {
      return NextResponse.json(
        { error: "Setiap anggota staf wajib memiliki jabatan dan nama" },
        { status: 400 }
      );
    }

    const department = await prisma.$transaction(async (transaction) => {
      await transaction.department.update({
        where: { id },
        data: {
          name,
          alias,
          focus: typeof body.focus === "string" ? body.focus.trim() : "",
          headName:
            typeof body.headName === "string" && body.headName.trim()
              ? body.headName.trim()
              : "-",
          description:
            typeof body.description === "string" ? body.description.trim() : "",
          code: typeof body.code === "string" ? body.code.trim() || null : null,
          sortOrder: Number.isInteger(body.sortOrder) ? body.sortOrder : 0,
        },
      });

      if (staffMembers) {
        await transaction.departmentStaff.deleteMany({ where: { departmentId: id } });
        if (staffMembers.length > 0) {
          await transaction.departmentStaff.createMany({
            data: staffMembers.map((member: { role: string; name: string; sortOrder: number }) => ({
              departmentId: id,
              ...member,
            })),
          });
        }
      }

      return transaction.department.findUniqueOrThrow({
        where: { id },
        include: { staffMembers: { orderBy: { sortOrder: "asc" } } },
      });
    });
    return NextResponse.json(department);
  } catch (error) {
    console.error("PUT /api/department/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui departemen" },
      { status: 500 }
    );
  }
}

export async function DELETE(_req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    await prisma.department.delete({ where: { id } });
    return NextResponse.json({ message: "Departemen berhasil dihapus" });
  } catch (error) {
    console.error("DELETE /api/department/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus departemen" },
      { status: 500 }
    );
  }
}
