import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { requireAdmin } from "@/lib/session";
import { deleteCertificate } from "./actions";
import { AlertTriangle } from "lucide-react";

export default async function AdminCertificatesPage() {
  await requireAdmin();
  const certificates = await prisma.certificate.findMany({ orderBy: { validTo: "asc" } });

  const now = new Date();
  const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Certificates ({certificates.length})</h2>
        <Link href="/dashboard/certificates/new" className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800">
          + New Certificate
        </Link>
      </div>
      {certificates.some((c) => c.validTo <= thirtyDaysFromNow) && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <AlertTriangle className="text-yellow-600" size={20} />
            <p className="text-yellow-800 font-medium">
              {certificates.filter((c) => c.validTo <= thirtyDaysFromNow).length} certificate(s) expiring within 30 days!
            </p>
          </div>
        </div>
      )}
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium hidden md:table-cell">Permit No</th>
                <th className="p-3 font-medium">Valid To</th>
                <th className="p-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {certificates.map((c) => {
                const isExpiringSoon = c.validTo <= thirtyDaysFromNow;
                const isExpired = c.validTo < now;
                return (
                  <tr key={c.id} className={`hover:bg-gray-50 ${isExpired ? "bg-red-50" : ""}`}>
                    <td className="p-3 font-medium">
                      {c.name}
                      {isExpiringSoon && !isExpired && <AlertTriangle className="inline ml-2 text-yellow-600" size={14} />}
                    </td>
                    <td className="p-3 hidden md:table-cell text-gray-600">{c.permitNo}</td>
                    <td className="p-3">
                      <span className={`text-xs px-2 py-1 rounded ${isExpired ? "bg-red-100 text-red-700" : isExpiringSoon ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>
                        {isExpired ? "Expired" : isExpiringSoon ? "Expiring Soon" : "Valid"} — {c.validTo.toLocaleDateString()}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2 whitespace-nowrap">
                      <Link href={`/dashboard/certificates/${c.id}`} className="text-primary hover:underline">Edit</Link>
                      <form action={deleteCertificate.bind(null, c.id)} className="inline">
                        <button className="text-red-600 hover:underline">Delete</button>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}