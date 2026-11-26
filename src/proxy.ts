import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AUTH_COOKIE, hashToken } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const password = process.env.SITE_PASSWORD;
  // If no password is configured, the site stays open.
  if (!password) return NextResponse.next();

  const token = request.cookies.get(AUTH_COOKIE)?.value;
  if (token && token === (await hashToken(password))) {
    return NextResponse.next();
  }

  const url = new URL("/unlock", request.url);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!unlock|api/unlock|_next/static|_next/image|favicon.ico).*)"],
};
