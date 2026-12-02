import { CertificateForm } from "../CertificateForm";
import { requireAdmin } from "@/lib/session";

export default async function NewCertificatePage() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">New Certificate</h2>
      <CertificateForm />
    </div>
  );
}