import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { CertificateForm } from "../CertificateForm";
import { requireAdmin } from "@/lib/session";

export default async function EditCertificatePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const cert = await prisma.certificate.findUnique({ where: { id } });
  if (!cert) notFound();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Edit: {cert.name}</h2>
      <CertificateForm
        initial={{
          id: cert.id,
          name: cert.name,
          issuer: cert.issuer,
          permitNo: cert.permitNo ?? undefined,
          validFrom: cert.validFrom.toISOString().slice(0, 10),
          validTo: cert.validTo.toISOString().slice(0, 10),
          fileUrl: cert.fileUrl,
        }}
      />
    </div>
  );
}