import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, FileText, Settings, LogOut, Image as ImageIcon, ShieldCheck } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. Verify Session Server-Side
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // 2. Redirect if not logged in
  if (!session) {
    redirect("/login");
  }

  // 3. Check Role (Basic RBAC)
  // Note: Better Auth stores user data. We assume 'role' exists or check email for now.
  // For MVP, we allow any logged in user, but in production we check session.user.role
  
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
             await auth.api.signOut({ headers: await headers() });
             redirect("/login");
           }}>
             <button type="submit" className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-red-50 text-red-600">
               <LogOut size={20} /> Sign Out
             </button>
           </form>
        </div>
      </aside>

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
            <Link href="/dashboard/gallery" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700">
            <ImageIcon size={20} /> Gallery
         </Link>
         <Link href="/dashboard/services" className="flex flex-col items-center p-2 text-gray-500">
            <Settings size={24} />
            <span className="text-xs">Services</span>
         </Link>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-20 md:pb-8">
        {children}
      </main>
    </div>
  );
}