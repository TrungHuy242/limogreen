import "server-only";
import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { cookies } from "next/headers";

// Phiên đăng nhập admin: cookie ký bằng jose, theo hướng dẫn Authentication của Next 16.

export const SESSION_COOKIE = "lg_session";
const SESSION_DAYS = 7;

export type SessionPayload = JWTPayload & { adminId: number };

function secretKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("Thiếu SESSION_SECRET (ít nhất 32 ký tự). Xem .env.example.");
  }
  return new TextEncoder().encode(secret);
}

export async function encrypt(payload: { adminId: number }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(secretKey());
}

export async function decrypt(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    return typeof payload.adminId === "number" ? (payload as SessionPayload) : null;
  } catch {
    return null;
  }
}

export async function createSession(adminId: number) {
  const token = await encrypt({ adminId });
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
