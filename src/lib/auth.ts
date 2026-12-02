import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
// IMPORTANT: Use the standard client that worked for seeding
import { PrismaClient } from "@prisma/client"; 

const prisma = new PrismaClient();

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
  advanced: {
    cookiePrefix: "westtron",
  },
  // Add this to debug why it's hanging
  logger: {
    level: "debug",
  },
});