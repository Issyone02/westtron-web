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
    // On https (Vercel) cookies must be secure + same-site lax
    defaultCookieAttributes: {
      secure: true,
      sameSite: "lax",
    },
  },
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  // Trust the production domain AND every *.vercel.app preview domain.
  trustedOrigins: [
    "https://westtron-web.vercel.app",
    "https://westtron-engineering.com.ng",
    (request) => {
      const origin = request.headers.get("origin") || "";
      return origin.endsWith(".vercel.app");
    },
  ],
});