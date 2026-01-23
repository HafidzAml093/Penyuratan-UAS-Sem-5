import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyAdmin } from "@/app/lib/auth";

export async function POST(request: Request) {
  const { username, password } = await request.json();
  if (verifyAdmin(username, password)) {
    (await cookies()).set("admin_token", "authenticated", {
      httpOnly: true,
      path: "/",
      maxAge: 3600,
    }); // 1 jam expire.
    return NextResponse.json({ success: true });
  }
  return NextResponse.json({ success: false }, { status: 401 });
}
