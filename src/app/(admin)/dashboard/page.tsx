import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { FolderOpen, Wrench, Mail, Award, Image as ImageIcon, Clock } from "lucide-react";

export default async function DashboardPage() {
  const [projectCount, serviceCount, enquiryCount, certCount, galleryCount] = await Promise.all([
    prisma.project.count(),
    prisma.service.count(),
    prisma.enquiry.count(),
    prisma.certificate.count(),
    prisma.galleryImage.count(),
  ]);

  // Pull the most recent items across all content types for a real activity feed
  const [recentProjects, recentServices, recentEnquiries, recentCerts, recentGallery] = await Promise.all([
    prisma.project.findMany({ orderBy: { createdAt: "desc" }, take: 3 }),
    prisma.service.findMany({ orderBy: { createdAt: "desc" }, take: 2 }),
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 3 }),
    prisma.certificate.findMany({ orderBy: { createdAt: "desc" }, take: 2 }),
    prisma.galleryImage.findMany({ orderBy: { createdAt: "desc" }, take: 3 }),
  ]);

  type Activity = { id: string; time: Date; icon: any; color: string; text: string };

  const activities: Activity[] = [
    ...recentProjects.map((p) => ({ id: `p-${p.id}`, time: p.createdAt, icon: FolderOpen, color: "text-blue-600 bg-blue-50", text: `Project added — ${p.title}` })),
    ...recentServices.map((s) => ({ id: `s-${s.id}`, time: s.createdAt, icon: Wrench, color: "text-green-600 bg-green-50", text: `Service added — ${s.title}` })),
    ...recentEnquiries.map((e) => ({ id: `e-${e.id}`, time: e.createdAt, icon: Mail, color: "text-purple-600 bg-purple-50", text: `New enquiry — ${e.subject} (${e.name})` })),
    ...recentCerts.map((c) => ({ id: `c-${c.id}`, time: c.createdAt, icon: Award, color: "text-orange-600 bg-orange-50", text: `Certificate added — ${c.name}` })),
    ...recentGallery.map((g) => ({ id: `g-${g.id}`, time: g.createdAt, icon: ImageIcon, color: "text-pink-600 bg-pink-50", text: `Gallery photo uploaded — ${g.title}` })),
  ].sort((a, b) => b.time.getTime() - a.time.getTime()).slice(0, 8);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>

      {/* Stat Cards — now 5, including Gallery */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard title="Total Projects" value={projectCount} color="blue" href="/dashboard/projects" />
        <StatCard title="Active Services" value={serviceCount} color="green" href="/dashboard/services" />
        <StatCard title="Enquiries" value={enquiryCount} color="purple" href="/dashboard/enquiries" />
        <StatCard title="Certificates" value={certCount} color="orange" href="/dashboard/certificates" />
        <StatCard title="Gallery Photos" value={galleryCount} color="pink" href="/dashboard/gallery" />
      </div>

      {/* Recent Activity — now live from the database */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock size={18} className="text-gray-500" /> Recent Activity
        </h3>

        {activities.length > 0 ? (
          <ul className="space-y-3">
            {activities.map((a) => {
              const Icon = a.icon;
              return (
                <li key={a.id} className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${a.color}`}>
                    <Icon size={16} />
                  </span>
                  <span className="text-sm text-gray-700 flex-1">{a.text}</span>
                  <span className="text-xs text-gray-400 whitespace-nowrap">{timeAgo(a.time)}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-gray-500 text-sm">No activity yet. Add a project, service, or upload a photo to see it here.</p>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, color, href }: { title: string; value: number; color: string; href: string }) {
  const colors: Record<string, string> = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-green-50 text-green-700 border-green-100",
    purple: "bg-purple-50 text-purple-700 border-purple-100",
    orange: "bg-orange-50 text-orange-700 border-orange-100",
    pink: "bg-pink-50 text-pink-700 border-pink-100",
  };
  return (
    <Link href={href} className={`p-4 rounded-lg border ${colors[color]} hover:shadow-md transition-shadow block`}>
      <p className="text-sm font-medium opacity-80">{title}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </Link>
  );
}

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return date.toLocaleDateString();
}