import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Users, Zap } from "lucide-react";
import { FadeUp, FadeLeft, FadeRight, ScaleIn, StaggerContainer, StaggerItem, HoverLift, Float } from "@/components/animations";
import { AnimatedCounter } from "@/components/animations";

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
      {/* Hero Section — Animated */}
      <section className="relative bg-primary text-white py-20 md:py-32 overflow-hidden">
        {/* Animated background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Float className="absolute top-10 right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
          <Float className="absolute bottom-10 left-10 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            {/* Animated badges */}
            <ScaleIn className="flex flex-wrap gap-2 mb-6">
              {certificates.map((cert) => (
                <span key={cert.id} className="bg-success/20 text-success px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 backdrop-blur-sm">
                  <ShieldCheck size={12} /> {cert.name.split(" ")[0]} Verified
                </span>
              ))}
            </ScaleIn>

            {/* Animated heading */}
            <FadeUp delay={0.2}>
              <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Premier Indigenous Oil & Gas Engineering Services
              </h1>
            </FadeUp>

            {/* Animated subtitle */}
            <FadeUp delay={0.4}>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl">
                Electrical instrumentation, procurement, high voltage systems, and general contracting for Nigeria's energy sector.
              </p>
            </FadeUp>

            {/* Animated buttons */}
            <FadeUp delay={0.6} className="flex flex-col sm:flex-row gap-4">
              <HoverLift>
                <Link href="/contact" className="bg-accent hover:bg-red-700 text-white px-8 py-4 rounded-lg font-medium text-center transition-colors block">
                  Request Technical Consultation
                </Link>
              </HoverLift>
              <HoverLift>
                <Link href="/services" className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-lg font-medium text-center transition-colors block">
                  View Our Services
                </Link>
              </HoverLift>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Stats Bar — Animated Counters */}
      <section className="container mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          <FadeUp delay={0.1} className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary"><AnimatedCounter value={8} /></p>
            <p className="text-sm text-gray-600 mt-1">Core Services</p>
          </FadeUp>
          <FadeUp delay={0.2} className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary"><AnimatedCounter value={7} /></p>
            <p className="text-sm text-gray-600 mt-1">Major Projects</p>
          </FadeUp>
          <FadeUp delay={0.3} className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary"><AnimatedCounter value={4} /></p>
            <p className="text-sm text-gray-600 mt-1">Active Certificates</p>
          </FadeUp>
          <FadeUp delay={0.4} className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary"><AnimatedCounter value={100} /><span className="text-2xl">%</span></p>
            <p className="text-sm text-gray-600 mt-1">Nigerian Workforce</p>
          </FadeUp>
        </div>
      </section>

      {/* Services Overview — Staggered Cards */}
      <section className="container mx-auto px-4">
        <FadeUp className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold text-neutral-dark mb-4">Our Engineering Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive solutions for upstream and downstream oil & gas operations</p>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <HoverLift>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow h-full">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Zap className="text-primary" size={24} />
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{service.description}</p>
                  <Link href={`/services/${service.slug}`} className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeUp className="text-center mt-8">
          <Link href="/services" className="text-primary font-medium hover:underline inline-flex items-center gap-1 group">
            View All 8 Services <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeUp>
      </section>

      {/* Featured Projects — Animated Cards */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <FadeUp className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-heading text-3xl font-bold text-neutral-dark mb-2">Featured Projects</h2>
              <p className="text-gray-600">Recent engineering deliverables across Nigeria</p>
            </div>
            <Link href="/projects" className="hidden md:flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all">
              View All <ArrowRight size={16} />
            </Link>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <StaggerItem key={project.id}>
                <HoverLift>
                  <Link href={`/projects/${project.slug}`} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm block">
                    <div className="h-48 bg-gray-200 relative overflow-hidden">
                      {project.images[0] ? (
                        <img
                          src={project.images[0].url}
                          alt={project.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No photo</div>
                      )}
                      <div className="absolute top-3 right-3">
                        <span className="text-xs bg-success text-white px-2 py-1 rounded font-medium">{project.status}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">{project.category}</span>
                      <h3 className="font-heading font-semibold text-lg mt-2 mb-2">{project.title}</h3>
                      <p className="text-gray-600 text-sm line-clamp-2">{project.description}</p>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                        <span className="text-xs text-gray-500">{project.client}</span>
                        <span className="text-xs text-gray-500">{project.location}</span>
                      </div>
                    </div>
                  </Link>
                </HoverLift>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="text-center mt-8 md:hidden">
            <Link href="/projects" className="text-primary font-medium hover:underline">View All Projects →</Link>
          </div>
        </div>
      </section>

      {/* Local Content Commitment — Split Animation */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-primary/5 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <FadeLeft>
              <h2 className="font-heading text-3xl font-bold text-neutral-dark mb-4">Committed to Local Content</h2>
              <p className="text-gray-600 mb-6">As a wholly indigenous company, we prioritize Nigerian manpower and local materials in every project we execute.</p>
              <ul className="space-y-3">
                {[
                  "95% of project materials sourced locally in Nigeria",
                  "100% Nigerian personnel on all projects",
                  "Training programs for young Nigerian engineers",
                ].map((item, i) => (
                  <FadeUp key={i} delay={0.1 * i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-gray-700">{item}</span>
                  </FadeUp>
                ))}
              </ul>
            </FadeLeft>

            <FadeRight delay={0.3}>
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <Users className="text-primary" size={32} />
                  <div>
                    <p className="text-3xl font-bold text-primary">
                      <AnimatedCounter value={100} />
                      <span className="text-xl">%</span>
                    </p>
                    <p className="text-gray-600 text-sm">Nigerian Workforce</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  Except where special technological skills are required, all personnel are Nigerians, supporting local capacity development.
                </p>
              </div>
            </FadeRight>
          </div>
        </div>
      </section>
    </div>
  );
}