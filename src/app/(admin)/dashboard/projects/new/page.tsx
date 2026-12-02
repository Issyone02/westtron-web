import { ProjectForm } from "../ProjectForm";
import { requireAdmin } from "@/lib/session";

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">New Project</h2>
      <ProjectForm />
    </div>
  );
}