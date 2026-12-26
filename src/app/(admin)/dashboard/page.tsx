import { prisma } from "@/lib/prisma";
import Link from "next/link";
import {
  FolderOpen, Wrench, Mail, Award, Image as ImageIcon, Clock,
  ShieldCheck, Calendar as CalendarIcon, ChevronLeft, ChevronRight,
  AlertTriangle, User,
} from "lucide-react";
import { CalendarNav } from "./CalendarNav";

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ month?: string; day?: string }> }) {
  const { month, day } = await searchParams;

  // Resolve the calendar month being viewed (defaults to current month)
  const now = new Date();
  const viewYear = month ? parseInt(month.slice(0, 4), 10) : now.getFullYear();
  const viewMonth = month ? parseInt(month.slice(4, 6), 10) - 1 : now.getMonth();
  const firstOfMonth = new Date(viewYear, viewMonth, 1);
  const lastOfMonth = new Date(viewYear, viewMonth + 1, 0, 23, 59, 59, 999);

  // Selected day filter (YYYY-MM-DD) -> start/end of that day
  let dayStart: Date | null = null;
  let dayEnd: Date | null = null;
  if (day) {
    dayStart = new Date(`${day}T00:00:00`);
    dayEnd = new Date(`${day}T23:59:59.999`);
  }

  const [
    projectCount, serviceCount, enquiryCount, certCount, galleryCount,
    recentAudit, monthAudit, upcomingCerts, adminUser,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.service.count(),
    prisma.enquiry.count(),
    prisma.certificate.count(),
    prisma.galleryImage.count(),
    // Last Activity: latest audit entries (optionally filtered to selected day)
    prisma.auditLog.findMany({
      where: dayStart && dayEnd ? { createdAt: { gte: dayStart, lte: dayEnd } } : undefined,
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    // Audit entries within the viewed month (to dot the calendar)
    prisma.auditLog.findMany({
      where: { createdAt: { gte: firstOfMonth, lte: lastOfMonth } },
      select: { createdAt: true },
    }),
    // Agenda: certificates expiring within 60 days
    prisma.certificate.findMany({
      where: { validTo: { gte: new Date(), lte: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000) } },
      orderBy: { validTo: "asc" },
      take: 5,
    }),
    // Current admin (for the profile header) — best-effort
    prisma.user.findFirst({ orderBy: { createdAt: "asc" } }),
  ]);

  // Build the set of days (1-31) in the viewed month that have activity
  const activeDays = new Set(monthAudit.map((a) => a.createdAt.getDate()));

  // Calendar grid math
  const startWeekday = firstOfMonth.getDay(); // 0=Sun
  const daysInMonth = lastOfMonth.getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const monthLabel = firstOfMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const prevMonth = new Date(viewYear, viewMonth - 1, 1);
  const nextMonth = new Date(viewYear, viewMonth + 1, 1);
  const fmt = (d: Date) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}`;

  const actionMeta: Record<string, { icon: any; color: string; label: string }> = {
    LOGIN: { icon: User, color: "text-slate-600 bg-slate-100", label: "Logged in" },
    LOGOUT: { icon: User, color: "text-slate-600 bg-slate-100", label: "Logged out" },
    PROJECT_CREATE: { icon: FolderOpen, color: "text-blue-600 bg-blue-50", label: "Project created" },
    PROJECT_UPDATE: { icon: FolderOpen, color: "text-blue-600 bg-blue-50", label: "Project updated" },
    PROJECT_DELETE: { icon: FolderOpen, color: "text-blue-600 bg-blue-50", label: "Project deleted" },
    SERVICE_CREATE: { icon: Wrench, color: "text-green-600 bg-green-50", label: "Service created" },
    SERVICE_UPDATE: { icon: Wrench, color: "text-green-600 bg-green-50", label: "Service updated" },
    SERVICE_DELETE: { icon: Wrench, color: "text-green-600 bg-green-50", label: "Service deleted" },
    SERVICE_TOGGLE: { icon: Wrench, color: "text-green-600 bg-green-50", label: "Service toggled" },
    CERTIFICATE_CREATE: { icon: Award, color: "text-orange-600 bg-orange-50", label: "Certificate added" },
    CERTIFICATE_UPDATE: { icon: Award, color: "text-orange-600 bg-orange-50", label: "Certificate updated" },
    CERTIFICATE_DELETE: { icon: Award, color: "text-orange-600 bg-orange-50", label: "Certificate deleted" },
    GALLERY_UPLOAD: { icon: ImageIcon, color: "text-pink-600 bg-pink-50", label: "Photo uploaded" },
    GALLERY_DELETE: { icon: ImageIcon, color: "text-pink-600 bg-pink-50", label: "Photo deleted" },
    GALLERY_TOGGLE: { icon: ImageIcon, color: "text-pink-600 bg-pink-50", label: "Photo toggled" },
  };

  return (
    <div className="space-y-6">
      {/* ===== Profile / Stat Header ===== */}
      <div className="bg-gradient-to-r from-primary to-blue-800 rounded-2xl p-6 md:p-8 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/15 flex items-center justify-center text-2xl font-bold backdrop-blur-sm">
              {(adminUser?.name ?? "A").charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold">Dashboard</h1>
              <p className="text-blue-100 text-sm">Welcome back, {adminUser?.name ?? "Admin"} · {adminUser?.email ?? ""}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/dashboard/audit" className="bg-white/15 hover:bg-white/25 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors">
              <ShieldCheck size={16} /> Audit Logs
            </Link>
            <Link href="/dashboard/gallery" className="bg-accent hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors">
              <ImageIcon size={16} /> Upload Photo
            </Link>
          </div>
        </div>
      </div>

      {/* ===== Stat Tiles ===== */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard title="Total Projects" value={projectCount} color="blue" href="/dashboard/projects" icon={FolderOpen} />
        <StatCard title="Active Services" value={serviceCount} color="green" href="/dashboard/services" icon={Wrench} />
        <StatCard title="Enquiries" value={enquiryCount} color="purple" href="/dashboard/enquiries" icon={Mail} />
        <StatCard title="Certificates" value={certCount} color="orange" href="/dashboard/certificates" icon={Award} />
        <StatCard title="Gallery Photos" value={galleryCount} color="pink" href="/dashboard/gallery" icon={ImageIcon} />
      </div>

      {/* ===== Main Grid: Activity + Calendar + Agenda ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Last Activity (fed from immutable audit log) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Clock size={18} className="text-gray-500" /> Last Activity
            </h3>
            {day && (
              <Link href={`/dashboard?month=${fmt(firstOfMonth)}`} className="text-xs text-primary hover:underline flex items-center gap-1">
                Clear day filter ✕
              </Link>
            )}
          </div>

          {day && <p className="text-xs text-gray-500 -mt-2 mb-4">Showing activity for {new Date(`${day}T00:00:00`).toLocaleDateString()}</p>}

          {recentAudit.length > 0 ? (
            <ul className="space-y-3">
              {recentAudit.map((a) => {
                const meta = actionMeta[a.action] ?? { icon: Clock, color: "text-gray-600 bg-gray-100", label: a.action };
                const Icon = meta.icon;
                return (
                  <li key={a.id} className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${meta.color}`}>
                      <Icon size={16} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-800 truncate">{meta.label}{a.target ? ` — ${a.target}` : ""}</p>
                      <p className="text-xs text-gray-400 truncate">{a.userEmail ?? "System"}</p>
                    </div>
                    <span className="text-xs text-gray-400 whitespace-nowrap">{timeAgo(a.createdAt)}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-gray-500 text-sm">No activity{day ? " on this day" : " yet"}. Perform an admin action to see it logged here.</p>
          )}

          <div className="mt-5 pt-4 border-t">
            <Link href="/dashboard/audit" className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
              View full immutable audit log <ChevronRight size={14} />
            </Link>
          </div>
        </div>

        {/* Live Calendar */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <CalendarIcon size={18} className="text-gray-500" /> Activity Calendar
          </h3>

          <div className="flex items-center justify-between mb-3">
            <CalendarNav href={`/dashboard?month=${fmt(prevMonth)}${day ? `&day=${day}` : ""}`} label="Previous month">
              <ChevronLeft size={18} />
            </CalendarNav>
            <span className="text-sm font-semibold">{monthLabel}</span>
            <CalendarNav href={`/dashboard?month=${fmt(nextMonth)}${day ? `&day=${day}` : ""}`} label="Next month">
              <ChevronRight size={18} />
            </CalendarNav>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-400 mb-1">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i} className="py-1">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((d, i) => {
              if (d === null) return <div key={i} />;
              const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
              const isActive = activeDays.has(d);
              const isSelected = day === dateStr;
              const isToday = d === now.getDate() && viewMonth === now.getMonth() && viewYear === now.getFullYear();
              return (
                <Link
                  key={i}
                  href={`/dashboard?month=${fmt(firstOfMonth)}&day=${dateStr}`}
                  className={`relative aspect-square flex items-center justify-center rounded-lg text-sm transition-colors ${
                    isSelected ? "bg-primary text-white" : isActive ? "bg-primary/10 text-primary font-semibold hover:bg-primary/20" : "text-gray-600 hover:bg-gray-100"
                  }`}
                  title={isActive ? "Activity on this day — click to filter" : "No activity"}
                >
                  {d}
                  {isToday && !isSelected && <span className="absolute bottom-1 w-1 h-1 rounded-full bg-accent" />}
                  {isActive && !isSelected && <span className="absolute bottom-1 w-1 h-1 rounded-full bg-primary" />}
                </Link>
              );
            })}
          </div>
          <p className="text-xs text-gray-400 mt-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" /> day has activity · click to filter
          </p>
        </div>
      </div>

      {/* ===== Agenda: Upcoming Certificate Expiries ===== */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle size={18} className="text-orange-500" /> Agenda — Certificates Expiring Soon
        </h3>
        {upcomingCerts.length > 0 ? (
          <ul className="divide-y">
            {upcomingCerts.map((c) => {
              const daysLeft = Math.ceil((c.validTo.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
              const urgent = daysLeft <= 14;
              return (
                <li key={c.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${urgent ? "text-red-600 bg-red-50" : "text-orange-600 bg-orange-50"}`}>
                      <Award size={16} />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{c.name}</p>
                      <p className="text-xs text-gray-400">{c.issuer}{c.permitNo ? ` · ${c.permitNo}` : ""}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${urgent ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"}`}>
                    {daysLeft} day{daysLeft === 1 ? "" : "s"} left
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-gray-500 text-sm">No certificates expiring within the next 60 days. You're all set.</p>
        )}
        <div className="mt-4 pt-4 border-t">
          <Link href="/dashboard/certificates" className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
            Manage certificates <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, color, href, icon: Icon }: { title: string; value: number; color: string; href: string; icon: any }) {
  const colors: Record<string, string> = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-green-50 text-green-700 border-green-100",
    purple: "bg-purple-50 text-purple-700 border-purple-100",
    orange: "bg-orange-50 text-orange-700 border-orange-100",
    pink: "bg-pink-50 text-pink-700 border-pink-100",
  };
  const iconColors: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
    pink: "bg-pink-100 text-pink-600",
  };
  return (
    <Link href={href} className={`p-4 rounded-xl border ${colors[color]} hover:shadow-md transition-shadow block`}>
      <div className="flex items-center justify-between mb-2">
        <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconColors[color]}`}><Icon size={16} /></span>
      </div>
      <p className="text-sm font-medium opacity-80">{title}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </Link>
  );
}

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(date).toLocaleDateString();
}