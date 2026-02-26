import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { updateProduct } from "@/lib/dashboard";
import type { ProductFormData } from "@/lib/dashboard";

async function isAuthed() {
  const c = await cookies();
  return c.get("dashboard_auth")?.value === process.env.DASHBOARD_SECRET;
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await params;
    const form: ProductFormData = await req.json();
    await updateProduct(id, form);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
