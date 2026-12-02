import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ServiceForm } from "../ServiceForm";
import { requireAdmin } from "@/lib/session";

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) notFound();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Edit: {service.title}</h2>
      <ServiceForm
        initial={{
          id: service.id,
          title: service.title,
          slug: service.slug,
          description: service.description,
          icon: service.icon ?? undefined,
          sortOrder: service.sortOrder,
        }}
      />
    </div>
  );
}