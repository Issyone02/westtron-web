import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.findUnique({
    where: { email: "admin@westtron-engineering.com.ng" },
    include: { accounts: true },
  });
  if (!user) return console.log("❌ NO USER — run db:register");
  console.log("✅ User exists:", user.email, "| Role:", user.role);
  console.log("✅ Account rows:", user.accounts.length, "| provider:", user.accounts[0]?.providerId);
  console.log("✅ Hash starts with:", user.accounts[0]?.password?.slice(0, 10));
}
main().finally(() => prisma.$disconnect());