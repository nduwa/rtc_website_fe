/**
 * JWT utilities using the `jose` library — compatible with Edge Runtime (middleware).
 * Does NOT import Prisma or bcrypt — safe to use in middleware.ts.
 */

import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET ?? "rtc-admin-secret-fallback";
const secret = new TextEncoder().encode(JWT_SECRET);

export type JwtPayload = {
  adminId: number;
  email: string;
};

export async function signToken(payload: JwtPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret);
}

export async function verifyToken(token: string): Promise<JwtPayload> {
  const { payload } = await jwtVerify(token, secret);
  return payload as unknown as JwtPayload;
}

export const COOKIE_NAME = "rtc_admin_session";
