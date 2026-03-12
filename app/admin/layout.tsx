import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/auth/signin?callbackUrl=/admin/dashboard");

  const user = session.user as { role?: string; status?: string };
  if (user.role !== "admin" && user.role !== "superadmin") {
    redirect("/become-reporter");
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <nav className="bg-slate-900 dark:bg-slate-950 border-b border-slate-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/admin/dashboard" className="font-bold text-white">
            Reporter Dashboard
          </Link>
          <Link href="/" className="text-sm text-slate-400 hover:text-white">
            Back to News
          </Link>
        </div>
      </nav>
      {children}
    </div>
  );
}
