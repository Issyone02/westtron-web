import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { Mail, Phone, User } from "lucide-react";

export default async function AdminEnquiriesPage() {
  await requireAdmin();
  const enquiries = await prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Enquiries ({enquiries.length})</h2>
      <div className="space-y-4">
        {enquiries.map((e) => (
          <div key={e.id} className="bg-white rounded-xl border p-6 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-lg">{e.subject}</h3>
                <p className="text-sm text-gray-500">Ref: {e.refNumber} • {e.createdAt.toLocaleDateString()}</p>
              </div>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">New</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <User size={16} />
                <span>{e.name}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail size={16} />
                <a href={`mailto:${e.email}`} className="text-primary hover:underline">{e.email}</a>
              </div>
              {e.phone && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone size={16} />
                  <a href={`tel:${e.phone}`} className="text-primary hover:underline">{e.phone}</a>
                </div>
              )}
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-700 whitespace-pre-wrap">{e.message}</div>
          </div>
        ))}
        {enquiries.length === 0 && <div className="text-center py-12 text-gray-500">No enquiries yet.</div>}
      </div>
    </div>
  );
}