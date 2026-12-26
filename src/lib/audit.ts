import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

// Maps requireAdmin()'s shape ({ user:{id,email,role}, ip, ua }) into recordAudit()'s fields.
export async function auditCtx() {
  const ctx = await requireAdmin();
  return {
    userId: ctx.user.id,
    userEmail: ctx.user.email,
    userRole: ctx.user.role,
    ipAddress: ctx.ip,
    userAgent: ctx.ua,
  };
}

export type AuditAction =
  | "LOGIN"
  | "LOGOUT"
  | "PROJECT_CREATE" | "PROJECT_UPDATE" | "PROJECT_DELETE"
  | "SERVICE_CREATE" | "SERVICE_UPDATE" | "SERVICE_DELETE" | "SERVICE_TOGGLE"
  | "CERTIFICATE_CREATE" | "CERTIFICATE_UPDATE" | "CERTIFICATE_DELETE"
  | "GALLERY_UPLOAD" | "GALLERY_DELETE" | "GALLERY_TOGGLE";

type AuditEntry = {
  userId?: string | null;
  userEmail?: string | null;
  userRole?: string | null;
  action: AuditAction;
  target?: string | null;
  details?: Record<string, unknown> | null;
  ipAddress?: string | null;
  userAgent?: string | null;
};

// Append-only. No update/delete path exists for this table anywhere in the app.
export async function recordAudit(entry: AuditEntry): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        userId: entry.userId ?? null,
        userEmail: entry.userEmail ?? null,
        userRole: entry.userRole ?? null,
        action: entry.action,
        target: entry.target ?? null,
        details: entry.details ? JSON.stringify(entry.details) : null,
        ipAddress: entry.ipAddress ?? null,
        userAgent: entry.userAgent ?? null,
      },
    });
  } catch (e) {
    // Never let audit logging break the actual operation
    console.error("AUDIT LOG FAILED:", e);
  }
}