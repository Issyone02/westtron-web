import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Wrench, FolderOpen, CheckCircle2 } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });
  return {
    title: service ? `${service.title} | WESTTRON Services` : "Service Not Found",
    description: service?.description.slice(0, 160),
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({
    where: { slug },
    include: {
      projects: {
        include: { project: true },
        orderBy: { project: { completionDate: "desc" } },
      },
    },
  });

  if (!service || !service.published) notFound();

  const relatedProjects = service.projects
    .map((ps) => ps.project)
    .filter((p) => p.published)
    .slice(0, 3);

  const otherServices = await prisma.service.findMany({
    where: { published: true, NOT: { id: service.id } },
    take: 4,
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/services" className="inline-flex items-center gap-1 text-primary text-sm font-medium mb-6 hover:underline">
        <ArrowLeft size={16} /> Back to Services
      </Link>

      {/* Hero */}
      <div className="bg-primary text-white rounded-2xl p-8 md:p-12 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
            <Wrench size={24} />
          </div>
          <span className="text-sm font-medium opacity-80">Service #{service.sortOrder}</span>
        </div>
        <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">{service.title}</h1>
        <p className="text-lg text-gray-200 max-w-3xl">{service.description}</p>
      </div>

      {/* Capability + CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-heading text-2xl font-bold text-neutral-dark mb-4">What We Deliver</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-success flex-shrink-0 mt-0.5" />
              <span>End-to-end execution by certified Nigerian engineers, fully compliant with NMDPRA &amp; NUPRC permits.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-success flex-shrink-0 mt-0.5" />
              <span>Local content commitment — materials sourced in Nigeria and manpower developed through on-the-job training.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-success flex-shrink-0 mt-0.5" />
              <span>HSE-first methodology aligned with ISO 9001 / 14001 / OHSAS 18001 principles.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-success flex-shrink-0 mt-0.5" />
              <span>Transparent pricing, scheduled delivery, and post-project support.</span>
            </li>
          </ul>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 h-fit">
          <h3 className="font-heading font-bold text-lg mb-2">Need {service.title}?</h3>
          <p className="text-sm text-gray-600 mb-4">Get a technical consultation and quotation from our engineering team.</p>
          <Link href={`/contact?service=${service.slug}`} className="block w-full bg-accent text-white text-center py-3 rounded-lg font-medium hover:bg-red-700 transition-colors">
            Request a Quote
          </Link>
          <a href="tel:+2348072281298" className="block w-full mt-3 border border-gray-300 text-gray-700 text-center py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Call +234 807 228 1298
          </a>
        </div>
      </div>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <div className="mb-12">
          <h2 className="font-heading text-2xl font-bold text-neutral-dark mb-6 flex items-center gap-2">
            <FolderOpen size={22} className="text-primary" /> Projects Using This Service
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((p) => (
              <Link key={p.id} href={`/projects/${p.slug}`} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">{p.category}</span>
                <h3 className="font-heading font-semibold text-lg mt-2 mb-1">{p.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-2">{p.description}</p>
                {p.client && <p className="text-xs text-gray-500 mt-3">{p.client}</p>}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Other Services */}
      <div>
        <h2 className="font-heading text-2xl font-bold text-neutral-dark mb-6">Other Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherServices.map((s) => (
            <Link key={s.id} href={`/services/${s.slug}`} className="bg-white p-4 rounded-xl border border-gray-100 hover:border-primary hover:shadow-sm transition-all">
              <span className="text-xs font-bold text-primary">{String(s.sortOrder).padStart(2, "0")}</span>
              <p className="font-heading font-semibold text-sm mt-1">{s.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}