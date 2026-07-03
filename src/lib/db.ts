import { PrismaClient } from "@/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

function createPrismaClient() {
  const url = process.env.DATABASE_URL ?? "";
  // Parse mysql://user:pass@host:port/database or mysql://user@host:port/database
  const match = url.match(/mysql:\/\/([^:@]+)(?::([^@]*))?@([^:/]+):(\d+)\/(.+)/);
  if (!match) {
    throw new Error(`Invalid DATABASE_URL: ${url}`);
  }

  const [, user, password, host, portStr, database] = match;
  const adapter = new PrismaMariaDb({
    host,
    port: Number(portStr),
    user,
    password: password ?? undefined,
    database,
    connectionLimit: 5,
  });

  return new PrismaClient({ adapter });
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
