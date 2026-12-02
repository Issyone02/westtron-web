import { ServiceForm } from "../ServiceForm";
import { requireAdmin } from "@/lib/session";

export default async function NewServicePage() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">New Service</h2>
      <ServiceForm />
    </div>
  );
}