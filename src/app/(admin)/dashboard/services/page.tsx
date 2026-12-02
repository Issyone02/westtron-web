import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { requireAdmin } from "@/lib/session";
import { deleteService, toggleServicePublish } from "./actions";

export default async function AdminServicesPage() {
  await requireAdmin();
  const services = await prisma.service.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Services ({services.length})</h2>
        <Link href="/dashboard/services/new" className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800">
          + New Service
        </Link>
      </div>
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="p-3 font-medium">Title</th>
                <th className="p-3 font-medium hidden md:table-cell">Order</th>
                <th className="p-3 font-medium hidden md:table-cell">Status</th>
                <th className="p-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {services.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="p-3 font-medium">{s.title}</td>
                  <td className="p-3 hidden md:table-cell text-gray-600">{s.sortOrder}</td>
                  <td className="p-3 hidden md:table-cell">
                    <span className={`text-xs px-2 py-1 rounded ${s.published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
                      {s.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2 whitespace-nowrap">
                    <Link href={`/dashboard/services/${s.id}`} className="text-primary hover:underline">Edit</Link>
                    <form action={toggleServicePublish.bind(null, s.id)} className="inline">
                      <button className="text-blue-600 hover:underline">{s.published ? "Unpublish" : "Publish"}</button>
                    </form>
                    <form action={deleteService.bind(null, s.id)} className="inline">
                      <button className="text-red-600 hover:underline">Delete</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}