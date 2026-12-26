"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/session";
import { recordAudit } from "@/lib/audit";

const CertificateSchema = z.object({
  name: z.string().min(3, "Name too short"),
  issuer: z.string().min(2),
  permitNo: z.string().optional(),
  validFrom: z.string(),
  validTo: z.string(),
  fileUrl: z.string().optional(),
});

export async function createCertificate(prevState: any, formData: FormData) {
  await requireAdmin();
  const entries = Array.from(formData.entries());
  const data = Object.fromEntries(entries);
  const parsed = CertificateSchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const d = parsed.data;
  await prisma.certificate.create({
    data: { 
      name: d.name, 
      issuer: d.issuer, 
      permitNo: d.permitNo || null, 
      validFrom: new Date(d.validFrom), 
      validTo: new Date(d.validTo), 
      fileUrl: d.fileUrl || "", // Fixed: use empty string instead of null
      verified: true 
    },
  });
  const ctx = await requireAdmin();
  await recordAudit({ ...ctx, action: "CERTIFICATE_CREATE", target: `Certificate: ${d.name}`, details: { permitNo: d.permitNo, validTo: d.validTo } });
  revalidatePath("/dashboard/certificates");
  redirect("/dashboard/certificates");
}

export async function updateCertificate(id: string, prevState: any, formData: FormData) {
  await requireAdmin();
  const entries = Array.from(formData.entries());
  const data = Object.fromEntries(entries);
  const parsed = CertificateSchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const d = parsed.data;
  await prisma.certificate.update({
    where: { id },
    data: { 
      name: d.name, 
      issuer: d.issuer, 
      permitNo: d.permitNo || null, 
      validFrom: new Date(d.validFrom), 
      validTo: new Date(d.validTo), 
      fileUrl: d.fileUrl || "" // Fixed: use empty string instead of null
    },
  });
  const ctx = await requireAdmin();
  await recordAudit({ ...ctx, action: "CERTIFICATE_UPDATE", target: `Certificate: ${d.name}`, details: { id, permitNo: d.permitNo, validTo: d.validTo } });
  revalidatePath("/dashboard/certificates");
  redirect("/dashboard/certificates");
}

export async function deleteCertificate(id: string) {
  const ctx = await requireAdmin();
  await prisma.certificate.delete({ where: { id } });
  await recordAudit({ ...ctx, action: "CERTIFICATE_DELETE", target: `Certificate id: ${id}` });
  revalidatePath("/dashboard/certificates");
}