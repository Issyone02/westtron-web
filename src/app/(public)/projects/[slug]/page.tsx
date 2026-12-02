import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Calendar, Building2, ArrowLeft, Wrench } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({ where: { slug } });
  return {
    title: project ? `${project.title} | WESTTRON Projects` : "Project Not Found",
    description: project?.description.slice(0, 160),
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      services: { include: { service: true } },
    },
  });

  if (!project || !project.published) notFound();

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/projects" className="inline-flex items-center gap-1 text-primary text-sm font-medium mb-6 hover:underline">
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      {/* Header */}
      <div className="mb-8">
        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">{project.category}</span>
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-neutral-dark mt-3 mb-2">{project.title}</h1>
        <p className="text-gray-600 max-w-3xl">{project.description}</p>
      </div>

      {/* Meta Bar */}
      <div className="flex flex-wrap gap-4 text-sm text-gray-600 bg-gray-50 rounded-xl p-4 mb-8">
        {project.client && <div className="flex items-center gap-2"><Building2 size={16} className="text-primary" />{project.client}</div>}
        {project.location && <div className="flex items-center gap-2"><MapPin size={16} className="text-primary" />{project.location}</div>}
        {project.completionDate && <div className="flex items-center gap-2"><Calendar size={16} className="text-primary" />Completed {new Date(project.completionDate).toLocaleDateString()}</div>}
        <div className={`flex items-center gap-2 ${project.status === "Completed" ? "text-success" : "text-yellow-600"}`}>
          <span className="w-2 h-2 rounded-full bg-current" />{project.status}
        </div>
      </div>

      {/* Image Gallery */}
      {project.images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {project.images.map((img) => (
            <figure key={img.id} className="rounded-xl overflow-hidden border border-gray-100 shadow-sm">
              <img src={img.url} alt={img.caption || project.title} className="w-full h-56 object-cover" />
              {img.caption && <figcaption className="bg-white p-3 text-xs text-gray-600">{img.caption}</figcaption>}
            </figure>
          ))}
        </div>
      ) : (
        <div className="bg-gray-50 rounded-xl p-12 text-center text-gray-400 mb-8 border border-dashed border-gray-200">
          Project photos coming soon.
        </div>
      )}

      {/* Related Services */}
      {project.services.length > 0 && (
        <div className="mb-8">
          <h2 className="font-heading text-xl font-bold mb-4 flex items-center gap-2">
            <Wrench size={20} className="text-primary" /> Services Delivered
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.services.map((ps) => (
              <Link key={ps.service.id} href={`/services/${ps.service.slug}`} className="text-sm bg-primary/10 text-primary px-3 py-1.5 rounded-lg hover:bg-primary/20 transition-colors">
                {ps.service.title}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="bg-primary/5 rounded-2xl p-6 text-center">
        <h3 className="font-heading font-bold text-lg mb-2">Want a similar project delivered?</h3>
        <p className="text-gray-600 text-sm mb-4">Our engineering team is ready to scope your requirements.</p>
        <Link href="/contact" className="inline-block bg-accent text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors">
          Request a Quote
        </Link>
      </div>
    </div>
  );
}