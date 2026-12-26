import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function requireAdmin() {
  const hdrs = await headers();
  const session = await auth.api.getSession({ headers: hdrs });
  if (!session) redirect("/login");

  // Pull the full user (with role) — session.user may not carry role depending on config
  const { prisma } = await import("@/lib/prisma");
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });

  return {
    session,
    user: {
      id: user?.id ?? session.user.id,
      email: session.user.email,
      role: user?.role ?? "ADMIN",
    },
    ip: hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ?? hdrs.get("x-real-ip") ?? null,
    ua: hdrs.get("user-agent") ?? null,
  };
}