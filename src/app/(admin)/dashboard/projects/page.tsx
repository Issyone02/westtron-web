import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { requireAdmin } from "@/lib/session";
import { deleteProject } from "./actions";

export default async function AdminProjectsPage() {
  await requireAdmin();
  const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Projects ({projects.length})</h2>
        <Link href="/dashboard/projects/new" className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800">
          + New Project
        </Link>
      </div>
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="p-3 font-medium">Title</th>
                <th className="p-3 font-medium hidden md:table-cell">Category</th>
                <th className="p-3 font-medium hidden md:table-cell">Status</th>
                <th className="p-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="p-3 font-medium">{p.title}</td>
                  <td className="p-3 hidden md:table-cell text-gray-600">{p.category}</td>
                  <td className="p-3 hidden md:table-cell">
                    <span className={`text-xs px-2 py-1 rounded ${p.status === "Completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2 whitespace-nowrap">
                    <Link href={`/dashboard/projects/${p.id}`} className="text-primary hover:underline">Edit</Link>
                    <form action={deleteProject.bind(null, p.id)} className="inline">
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