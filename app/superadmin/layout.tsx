import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/auth/signin");
  const user = session.user as { role?: string };
  if (user.role !== "superadmin") redirect("/");

  return (
    <div className="min-h-screen flex bg-slate-900">
      <aside className="w-64 bg-slate-950 border-r border-slate-700 p-4">
        <Link href="/superadmin" className="block font-bold text-white mb-6">
          Super Admin
        </Link>
        <nav className="space-y-1">
          <Link href="/superadmin" className="block py-2 text-slate-400 hover:text-white">
            Dashboard
          </Link>
          <Link href="/superadmin/reporters" className="block py-2 text-slate-400 hover:text-white">
            Reporter Applications
          </Link>
          <Link href="/superadmin/manage-reporters" className="block py-2 text-slate-400 hover:text-white">
            Manage Reporters
          </Link>
          <Link href="/superadmin/news-moderation" className="block py-2 text-slate-400 hover:text-white">
            News Moderation
          </Link>
          <Link href="/superadmin/notifications" className="block py-2 text-slate-400 hover:text-white">
            Notifications
          </Link>
          <Link href="/superadmin/analytics" className="block py-2 text-slate-400 hover:text-white">
            Analytics
          </Link>
          <Link href="/" className="block py-2 text-slate-400 hover:text-white">
            View Site
          </Link>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto p-6">{children}</main>
    </div>
  );
}
