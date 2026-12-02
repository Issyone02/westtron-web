import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Users, Zap } from "lucide-react";

export default async function HomePage() {
  const [services, projects, certificates] = await Promise.all([
    prisma.service.findMany({ where: { published: true }, take: 4, orderBy: { sortOrder: "asc" } }),
    prisma.project.findMany({
  where: { published: true },
  take: 3,
  orderBy: { completionDate: "desc" },
  include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
}),
    prisma.certificate.findMany({ where: { verified: true }, take: 2 }),
  ]);

  return (
    <div className="space-y-16">
      <section className="relative bg-primary text-white py-20 md:py-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-6">
              {certificates.map((cert) => (
                <span key={cert.id} className="bg-success/20 text-success px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <ShieldCheck size={12} /> {cert.name.split(" ")[0]} Verified
                </span>
              ))}
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Premier Indigenous Oil & Gas Engineering Services
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Electrical instrumentation, procurement, high voltage systems, and general contracting for Nigeria's energy sector.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="bg-accent hover:bg-red-700 text-white px-8 py-4 rounded-lg font-medium text-center transition-colors">
                Request Technical Consultation
              </Link>
              <Link href="/services" className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-lg font-medium text-center transition-colors">
                View Our Services
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70 z-0" />
      </section>

      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold text-neutral-dark mb-4">Our Engineering Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive solutions for upstream and downstream oil & gas operations</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-primary" size={24} />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{service.description}</p>
              <Link href={`/services/${service.slug}`} className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                Learn More <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/services" className="text-primary font-medium hover:underline">View All 8 Services →</Link>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-heading text-3xl font-bold text-neutral-dark mb-2">Featured Projects</h2>
              <p className="text-gray-600">Recent engineering deliverables across Nigeria</p>
            </div>
            <Link href="/projects" className="hidden md:flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
          <div className="h-48 bg-gray-200 relative overflow-hidden">
            {project.images[0] ? (
              <img src={project.images[0].url} alt={project.title} className="w-full h-full object-cover" />
              ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No photo</div>
                  )}
            </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">{project.category}</span>
                    <span className="text-xs text-gray-500">{project.location}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{project.client}</span>
                    <span className="text-xs bg-success/10 text-success px-2 py-1 rounded">{project.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link href="/projects" className="text-primary font-medium hover:underline">View All Projects →</Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="bg-primary/5 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold text-neutral-dark mb-4">Committed to Local Content</h2>
              <p className="text-gray-600 mb-6">As a wholly indigenous company, we prioritize Nigerian manpower and local materials in every project we execute.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3"><div className="w-2 h-2 bg-accent rounded-full" /><span className="text-gray-700">95% of project materials sourced locally in Nigeria</span></li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 bg-accent rounded-full" /><span className="text-gray-700">100% Nigerian personnel on all projects</span></li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 bg-accent rounded-full" /><span className="text-gray-700">Training programs for young Nigerian engineers</span></li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <Users className="text-primary" size={32} />
                <div>
                  <p className="text-3xl font-bold text-primary">100%</p>
                  <p className="text-gray-600 text-sm">Nigerian Workforce</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">Except where special technological skills are required, all personnel are Nigerians, supporting local capacity development.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}