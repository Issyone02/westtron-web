import { PrismaClient } from "@prisma/client";
import * as argon2 from "argon2";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@westtron-engineering.com.ng";
  const rawPassword = "WesttronAdmin2026!"; 
  
  console.log(`🔐 Setting secure password for ${email} using Argon2...`);

  // Hash using Argon2 (Better Auth default)
  const hashedPassword = await argon2.hash(rawPassword);

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    console.error("❌ User not found. Run 'npm run db:seed' first.");
    return;
  }

  // Check if account exists
  const existingAccount = await prisma.account.findFirst({
    where: { userId: user.id, providerId: "credential" },
  });

  if (existingAccount) {
    await prisma.account.update({
      where: { id: existingAccount.id },
      data: { password: hashedPassword },
    });
    console.log("✅ Password updated successfully with Argon2 hash.");
  } else {
    await prisma.account.create({
      data: {
        userId: user.id,
        accountId: user.id,
        providerId: "credential",
        password: hashedPassword,
      },
    });
    console.log("✅ Account created successfully with Argon2 hash.");
  }

  console.log(`\n🔑 Login Credentials:`);
  console.log(`Email: ${email}`);
  console.log(`Password: ${rawPassword}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });