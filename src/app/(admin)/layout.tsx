import { recordAudit, auditCtx } from "@/lib/audit";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, FileText, Settings, LogOut, Image as ImageIcon, ShieldCheck, User } from "lucide-react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const { prisma } = await import("@/lib/prisma");
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  const initial = (user?.name ?? session.user.name ?? "A").charAt(0).toUpperCase();

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r bg-white">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-primary">WESTTRON Admin</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700">
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link href="/dashboard/projects" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700">
            <FileText size={20} /> Projects
          </Link>
          <Link href="/dashboard/services" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700">
            <Settings size={20} /> Services
          </Link>
          <Link href="/dashboard/gallery" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700">
            <ImageIcon size={20} /> Gallery
          </Link>
          <Link href="/dashboard/audit" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700">
            <ShieldCheck size={20} /> Audit Logs
          </Link>
        </nav>
        <div className="p-4 border-t">
          <form action={async () => {
            "use server";
            
            // Capture audit context BEFORE destroying the session
            try {
              const ctx = await auditCtx();
              await recordAudit({ 
                ...ctx, 
                action: "LOGOUT", 
                target: `Logout: ${ctx.userEmail}` 
              });
            } catch (e) {
              console.error("AUDIT LOGOUT FAILED:", e);
            }

            await auth.api.signOut({ headers: await headers() });
            redirect("/login");
          }}>
            <button type="submit" className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-red-50 text-red-600">
              <LogOut size={20} /> Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-8">
        {/* Universal Blue Header - Mobile Responsive */}
        <div className="bg-gradient-to-r from-primary to-blue-800 px-4 md:px-8 py-4 md:py-6 text-white shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/15 flex items-center justify-center text-lg md:text-xl font-bold backdrop-blur-sm flex-shrink-0">
                {initial}
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-base md:text-xl font-bold truncate">{children ? "" : "Dashboard"}</h1>
                <p className="text-blue-100 text-xs md:text-sm truncate">{user?.name ?? "Admin"} · {session.user.email}</p>
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <Link href="/dashboard/audit" className="bg-white/15 hover:bg-white/25 px-2 md:px-3 py-1.5 md:py-2 rounded-lg text-[10px] md:text-xs font-medium flex items-center gap-1 transition-colors whitespace-nowrap">
                <ShieldCheck size={12} className="md:size-14" /> <span className="hidden xs:inline">Audit</span> Logs
              </Link>
              <Link href="/dashboard/gallery" className="bg-accent hover:bg-red-700 px-2 md:px-3 py-1.5 md:py-2 rounded-lg text-[10px] md:text-xs font-medium flex items-center gap-1 transition-colors whitespace-nowrap">
                <ImageIcon size={12} className="md:size-14" /> <span className="hidden xs:inline">Upload</span> Photo
              </Link>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-2 z-50 safe-area-pb">
         <Link href="/dashboard" className="flex flex-col items-center p-2 text-primary">
            <LayoutDashboard size={24} />
            <span className="text-xs">Home</span>
         </Link>
         <Link href="/dashboard/projects" className="flex flex-col items-center p-2 text-gray-500">
            <FileText size={24} />
            <span className="text-xs">Projects</span>
         </Link>
         <Link href="/dashboard/gallery" className="flex flex-col items-center p-2 text-gray-500">
            <ImageIcon size={24} />
            <span className="text-xs">Gallery</span>
         </Link>
         <Link href="/dashboard/services" className="flex flex-col items-center p-2 text-gray-500">
            <Settings size={24} />
            <span className="text-xs">Services</span>
         </Link>
      </nav>
    </div>
  );
}