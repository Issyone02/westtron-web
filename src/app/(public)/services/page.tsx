import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";

export default async function ServicesPage() {
  const services = await prisma.service.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-neutral-dark mb-2">Our Services</h1>
        <p className="text-gray-600">Comprehensive engineering solutions for the oil & gas sector</p>
      </div>
      <div className="space-y-4">
        {services.map((service) => (
          <div key={service.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-heading font-semibold text-lg text-neutral-dark mb-2">{service.title}</h2>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 ml-4">
                  <span className="text-primary font-bold">{service.sortOrder}</span>
                </div>
              </div>
              <div className="flex gap-3 pt-4 border-t border-gray-50">
                <Link href={`/contact?service=${service.slug}`} className="flex-1 bg-primary text-white text-center py-2.5 rounded-lg text-sm font-medium hover:bg-blue-800 transition-colors">Request Quote</Link>
                <Link href={`/services/${service.slug}`} className="flex-1 border border-gray-200 text-gray-700 text-center py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">Details <ChevronRight size={14} /></Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 bg-primary/5 rounded-2xl p-6 text-center">
        <h3 className="font-heading font-bold text-xl mb-2">Need a Custom Solution?</h3>
        <p className="text-gray-600 mb-4 text-sm">Our engineers are ready to discuss your specific project requirements.</p>
        <a href="tel:+2348072281298" className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors">
          <Phone size={18} /> Call Engineering Team
        </a>
      </div>
    </div>
  );
}