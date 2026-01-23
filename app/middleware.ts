import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin")) {
    const token = request.cookies.get("admin_token")?.value;
    if (!token || token !== "authenticated") {
      return NextResponse.redirect(new URL("/admin/login", request.nextUrl));
    }
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
