import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { MapPin, Calendar, Building2, ImageOff } from "lucide-react";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    where: { published: true },
    orderBy: { completionDate: "desc" },
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-neutral-dark mb-2">Project Portfolio</h1>
        <p className="text-gray-600">Verified engineering deliverables across Nigeria's energy sector</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => {
          const cover = project.images[0];
          return (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow group"
            >
              <div className="h-48 bg-gray-100 relative overflow-hidden">
                {cover ? (
                  <img
                    src={cover.url}
                    alt={cover.caption || project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                    <ImageOff size={32} />
                    <span className="text-xs mt-2">No photo yet</span>
                  </div>
                )}
                <div className="absolute bottom-3 left-3">
                  <span className={`text-xs px-2 py-1 rounded font-medium ${project.status === "Completed" ? "bg-success text-white" : "bg-yellow-500 text-white"}`}>
                    {project.status}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded self-start mb-2">
                  {project.category}
                </span>
                <h3 className="font-heading font-semibold text-lg mb-2 text-neutral-dark">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-2">{project.description}</p>
                <div className="space-y-1 pt-3 border-t border-gray-50 text-xs text-gray-500">
                  {project.client && <div className="flex items-center gap-2"><Building2 size={12} />{project.client}</div>}
                  {project.location && <div className="flex items-center gap-2"><MapPin size={12} />{project.location}</div>}
                  {project.completionDate && <div className="flex items-center gap-2"><Calendar size={12} />{new Date(project.completionDate).getFullYear()}</div>}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {projects.length === 0 && (
        <div className="text-center py-12"><p className="text-gray-500">No projects available at the moment.</p></div>
      )}
    </div>
  );
}