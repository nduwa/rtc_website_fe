/**
 * Server-side auth helpers — uses Prisma + bcryptjs.
 * Do NOT import this in middleware.ts (not Edge-safe).
 * Use jwt.ts for Edge-compatible JWT operations.
 */

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { prisma } from "./db";
import { verifyToken, COOKIE_NAME, type JwtPayload } from "./jwt";

// ── Password hashing ─────────────────────────────────────────────────────────

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// ── Session helpers ───────────────────────────────────────────────────────────

/** Get the current admin from the session cookie. Returns null if not logged in. */
export async function getCurrentAdmin(): Promise<{ id: number; email: string; name: string } | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;

    const payload: JwtPayload = await verifyToken(token);
    const admin = await prisma.adminUser.findUnique({
      where: { id: payload.adminId },
      select: { id: true, email: true, name: true },
    });
    return admin;
  } catch {
    return null;
  }
}

/** Throw a 401 Response if the request is not authenticated. */
export async function requireAdmin(request: Request): Promise<JwtPayload> {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
  const token = match?.[1];

  if (!token) {
    throw new Response("Unauthorized", { status: 401 });
  }

  try {
    return await verifyToken(token);
  } catch {
    throw new Response("Unauthorized", { status: 401 });
  }
}
