import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ProjectForm } from "../ProjectForm";
import { requireAdmin } from "@/lib/session";
import { ImageUploadForm } from "./ImageUploadForm";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });
  if (!project) notFound();

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Edit: {project.title}</h2>
      <ProjectForm
        initial={{
          id: project.id,
          title: project.title,
          slug: project.slug,
          category: project.category,
          client: project.client ?? undefined,
          location: project.location ?? undefined,
          description: project.description,
          status: project.status,
          completionDate: project.completionDate ? project.completionDate.toISOString().slice(0, 10) : undefined,
        }}
      />
      <div className="border-t pt-8">
        <h3 className="text-xl font-semibold mb-4">Project Images</h3>
        <ImageUploadForm projectId={project.id} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {project.images.map((img) => (
            <div key={img.id} className="relative group">
              <img src={img.url} alt={img.caption || ""} className="w-full h-32 object-cover rounded-lg" />
              {img.caption && <p className="text-xs mt-1 text-gray-600">{img.caption}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}