import { prisma } from "./db";

/** Read a single content value by key. Returns fallback if not found. */
export async function getContent(key: string, fallback = ""): Promise<string> {
  try {
    const row = await prisma.siteContent.findUnique({ where: { key } });
    return row?.value ?? fallback;
  } catch {
    return fallback;
  }
}

/** Read all content for a page as a key→value map. */
export async function getPageContent(page: string): Promise<Record<string, string>> {
  try {
    const rows = await prisma.siteContent.findMany({ where: { page } });
    return Object.fromEntries(rows.map((r) => [r.key, r.value]));
  } catch {
    return {};
  }
}

/** Parse a JSON content value, returning fallback if missing/invalid. */
export function parseJsonContent<T>(value: string | undefined, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}
