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
        after: async (session, req) => {
          try {
            const { recordAudit } = await import("@/lib/audit");
            const user = await prisma.user.findUnique({ where: { id: session.userId } });
            
            // Extract IP and UA from the request object passed by Better Auth
            const ipAddress = req?.headers?.get("x-forwarded-for")?.split(",")[0]?.trim() 
                           ?? req?.headers?.get("x-real-ip") 
                           ?? null;
            const userAgent = req?.headers?.get("user-agent") ?? null;

            await recordAudit({
              userId: session.userId,
              userEmail: user?.email ?? null,
              userRole: user?.role ?? null,
              action: "LOGIN",
              target: `Login: ${user?.email ?? session.userId}`,
              ipAddress,
              userAgent,
            });
          } catch (e) {
            console.error("AUDIT LOGIN HOOK FAILED:", e);
          }
        },
      },
    },
  },
});