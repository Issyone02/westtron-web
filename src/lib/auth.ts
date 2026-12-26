import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
  advanced: {
    cookiePrefix: "westtron",
    defaultCookieAttributes: {
      secure: true,
      sameSite: "lax",
    },
  },
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [
    "https://westtron-web.vercel.app",
    "https://westtron-engineering.com.ng",
    "http://localhost:3000"
  ],
  databaseHooks: {
    session: {
      create: {
        after: async (session) => {
          try {
            const { recordAudit } = await import("@/lib/audit");
            const user = await prisma.user.findUnique({ where: { id: session.userId } });
            await recordAudit({
              userId: session.userId,
              userEmail: user?.email ?? null,
              userRole: user?.role ?? null,
              action: "LOGIN",
              target: `Login: ${user?.email ?? session.userId}`,
            });
          } catch (e) {
            console.error("AUDIT LOGIN HOOK FAILED:", e);
          }
        },
      },
    },
  },
});