import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { updateOrderStatus } from "@/lib/dashboard";

async function isAuthed(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get("dashboard_auth")?.value === process.env.DASHBOARD_SECRET;
}

export async function PATCH(req: NextRequest) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { order_id, status } = await req.json();
  if (!order_id || !status) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  await updateOrderStatus(order_id, status);
  return NextResponse.json({ ok: true });
}
