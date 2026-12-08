import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Chặn sớm: chưa đăng nhập thì không vào được /admin. Kiểm tra thật nằm ở src/lib/dal.ts.

const LOGIN_PATH = "/admin/login";

async function hasValidSession(request: NextRequest) {
  const token = request.cookies.get("lg_session")?.value;
  const secret = process.env.SESSION_SECRET;
  if (!token || !secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ["HS256"] });
    return true;
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const loggedIn = await hasValidSession(request);

  if (pathname === LOGIN_PATH) {
    return loggedIn ? NextResponse.redirect(new URL("/admin", request.url)) : NextResponse.next();
  }
  if (!loggedIn) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
