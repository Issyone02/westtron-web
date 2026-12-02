import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export async function warmupDb() {
  try { await prisma.$queryRaw`SELECT 1`; } catch (e) { console.warn("DB warmup skipped:", e); }
}