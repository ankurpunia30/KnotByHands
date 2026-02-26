import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { createCategory, updateCategory, deleteCategory } from "@/lib/dashboard";
import { slugify } from "@/lib/utils";

async function checkAuth() {
  const jar = await cookies();
  return jar.get("dashboard_auth")?.value === process.env.DASHBOARD_SECRET;
}

export async function POST(req: NextRequest) {
  if (!(await checkAuth())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { name, description, image } = await req.json();
  if (!name) return NextResponse.json({ error: "Name required" }, { status: 400 });
  await createCategory({ name, slug: slugify(name), description, image });
  return NextResponse.json({ ok: true });
}

export async function PUT(req: NextRequest) {
  if (!(await checkAuth())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, name, description, image } = await req.json();
  if (!id || !name) return NextResponse.json({ error: "id and name required" }, { status: 400 });
  await updateCategory(id, { name, slug: slugify(name), description, image });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  if (!(await checkAuth())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  await deleteCategory(id);
  return NextResponse.json({ ok: true });
}
