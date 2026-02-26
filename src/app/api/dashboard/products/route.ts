import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createProduct, toggleProductActive, deleteProduct } from "@/lib/dashboard";
import type { ProductFormData } from "@/lib/dashboard";

async function isAuthed() {
  const c = await cookies();
  return c.get("dashboard_auth")?.value === process.env.DASHBOARD_SECRET;
}

// POST — create new product
export async function POST(req: NextRequest) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const form: ProductFormData = await req.json();
    const id = await createProduct(form);
    return NextResponse.json({ id });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

// PATCH — toggle is_active
export async function PATCH(req: NextRequest) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { product_id, is_active } = await req.json();
  await toggleProductActive(product_id, is_active);
  return NextResponse.json({ ok: true });
}

// DELETE — remove product
export async function DELETE(req: NextRequest) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { product_id } = await req.json();
  await deleteProduct(product_id);
  return NextResponse.json({ ok: true });
}
