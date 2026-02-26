import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  const { secret } = await req.json();
  if (secret !== process.env.DASHBOARD_SECRET) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
  }
  const cookieStore = await cookies();
  cookieStore.set("dashboard_auth", process.env.DASHBOARD_SECRET!, {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
    sameSite: "lax",
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete("dashboard_auth");
  return NextResponse.json({ ok: true });
}
