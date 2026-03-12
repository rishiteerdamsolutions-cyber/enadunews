import { auth } from "@/lib/auth";
import Link from "next/link";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <div className="max-w-lg mx-auto p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Profile</h1>
        <Link
          href="/auth/signin"
          className="block w-full py-4 text-center rounded-xl bg-blue-600 text-white font-semibold"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Profile</h1>
      <div className="space-y-4">
        <p className="text-slate-600 dark:text-slate-400">
          Signed in as <strong className="text-slate-900 dark:text-white">{session.user.email}</strong>
        </p>
        <Link
          href="/admin/dashboard"
          className="block py-3 px-4 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white text-center"
        >
          Reporter Dashboard
        </Link>
        <Link
          href="/api/auth/signout"
          className="block py-3 px-4 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-center"
        >
          Sign Out
        </Link>
      </div>
    </div>
  );
}
