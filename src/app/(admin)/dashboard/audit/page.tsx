import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { ShieldCheck, Search } from "lucide-react";

export default async function AuditLogsPage({ searchParams }: { searchParams: Promise<{ q?: string; action?: string }> }) {
  await requireAdmin();
  const { q, action } = await searchParams;

  const logs = await prisma.auditLog.findMany({
    where: {
      ...(q ? { OR: [{ userEmail: { contains: q, mode: "insensitive" } }, { target: { contains: q, mode: "insensitive" } }, { action: { contains: q, mode: "insensitive" } }] } : {}),
      ...(action ? { action } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const actions = Array.from(new Set(logs.map((l) => l.action)));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <ShieldCheck className="text-primary" size={24} />
        <h2 className="text-2xl font-bold">Audit Logs</h2>
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full ml-2">Immutable · append-only</span>
      </div>

      <p className="text-sm text-gray-500 -mt-4">
        Every admin action is recorded here and cannot be edited or deleted from the application.
      </p>

      <form className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input name="q" defaultValue={q} placeholder="Search email, target, action..." className="w-full pl-9 p-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-primary" />
        </div>
        <select name="action" defaultValue={action} className="p-2.5 border rounded-lg bg-white">
          <option value="">All actions</option>
          {actions.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        <button className="bg-primary text-white px-5 rounded-lg font-medium hover:bg-blue-800">Filter</button>
      </form>

      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="p-3 font-medium">When</th>
                <th className="p-3 font-medium">Who</th>
                <th className="p-3 font-medium">Action</th>
                <th className="p-3 font-medium hidden md:table-cell">Target</th>
                <th className="p-3 font-medium hidden lg:table-cell">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {logs.map((l) => (
                <tr key={l.id} className="hover:bg-gray-50">
                  <td className="p-3 whitespace-nowrap text-gray-500">{new Date(l.createdAt).toLocaleString()}</td>
                  <td className="p-3 font-medium">{l.userEmail ?? "—"}</td>
                  <td className="p-3"><span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{l.action}</span></td>
                  <td className="p-3 hidden md:table-cell text-gray-600">{l.target ?? "—"}</td>
                  <td className="p-3 hidden lg:table-cell text-gray-400 text-xs">{l.ipAddress ?? "—"}</td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-gray-400">No audit entries yet. Perform an admin action to see it logged here.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}