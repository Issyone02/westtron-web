import { PrismaClient } from "@prisma/client";
import { auth } from "../src/lib/auth";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@westtron-engineering.com.ng";
  const name = "System Administrator";
  const password = "WesttronAdmin2026!";

  console.log(`🔐 Registering admin via Better Auth API...`);

  // Define mock request headers OUTSIDE try/catch for global access
  const mockHeaders = new Headers({ "content-type": "application/json" });

  try {
    await auth.api.signUpEmail({
      body: { email, password, name },
      headers: mockHeaders,
    });

    console.log("✅ Admin registered successfully.");
    
    // Update role to SUPER_ADMIN
    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      await prisma.user.update({
        where: { id: user.id },
        data: { role: "SUPER_ADMIN" },
      });
      console.log("✅ Role updated to SUPER_ADMIN");
    }

  } catch (error: any) {
    if (error.message?.includes("already exists")) {
      console.log("⚠️ User already exists. Cleaning up old account...");
      
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        await prisma.account.deleteMany({ where: { userId: existingUser.id } });
        await prisma.session.deleteMany({ where: { userId: existingUser.id } });
        await prisma.user.delete({ where: { id: existingUser.id } });
        console.log("🗑️ Old account deleted.");
      }
      
      console.log("🔄 Re-registering...");
      await auth.api.signUpEmail({
        body: { email, password, name },
        headers: mockHeaders, // Now accessible here
      });
      
      const newUser = await prisma.user.findUnique({ where: { email } });
      if (newUser) {
        await prisma.user.update({
          where: { id: newUser.id },
          data: { role: "SUPER_ADMIN" },
        });
      }
      console.log("✅ Re-registered successfully.");
    } else {
      console.error("❌ Registration failed:", error);
    }
  }

  console.log(`\n🔑 Login Credentials:`);
  console.log(`Email: ${email}`);
  console.log(`Password: ${password}`);
}

main()
  .catch(console.error)
  .finally(async () => await prisma.$disconnect());