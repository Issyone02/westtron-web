import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function DashboardPage() {
  const [projectCount, serviceCount, enquiryCount, certCount] = await Promise.all([
    prisma.project.count(),
    prisma.service.count(),
    prisma.enquiry.count(),
    prisma.certificate.count(),
  ]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Projects" value={projectCount} color="blue" />
        <StatCard title="Active Services" value={serviceCount} color="green" />
        <StatCard title="Enquiries" value={enquiryCount} color="purple" />
        <StatCard title="Certificates" value={certCount} color="orange" />
      </div>
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <p className="text-gray-500">System initialized with WESTTRON profile data.</p>
        <ul className="mt-4 space-y-2 text-sm text-gray-600">
          <li>✅ 8 Services loaded (Electrical Instrumentation, Procurement, etc.)</li>
          <li>✅ 7 Projects loaded (Chevron, Dangote, AES, etc.)</li>
          <li>✅ 4 Certificates verified (NMDPRA, NUPRC, Tax, NSITF)</li>
        </ul>
      </div>
    </div>
  );
}

function StatCard({ title, value, color }: { title: string; value: number; color: string }) {
  const colors: Record<string, string> = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-green-50 text-green-700 border-green-100",
    purple: "bg-purple-50 text-purple-700 border-purple-100",
    orange: "bg-orange-50 text-orange-700 border-orange-100",
  };
  return (
    <div className={`p-4 rounded-lg border ${colors[color]}`}>
      <p className="text-sm font-medium opacity-80">{title}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}