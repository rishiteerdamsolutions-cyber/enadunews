import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { PLATFORM_NAME } from "@/lib/config";

export default async function BecomeReporterPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/signin?callbackUrl=/become-reporter/apply");
  }

  const user = session.user as { role?: string; status?: string };
  if (user.role === "admin" || user.role === "superadmin") {
    redirect("/admin/dashboard");
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
        Become a Reporter
      </h1>
      <p className="text-slate-600 dark:text-slate-300 mb-8">
        Join {PLATFORM_NAME} as a paid reporter. Submit news, get verified, and reach thousands of readers.
      </p>
      <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 mb-8 space-y-2">
        <li>Fill the application form</li>
        <li>Pay one-time platform fee</li>
        <li>Get verified by our team</li>
        <li>Start submitting news</li>
      </ul>
      <Link
        href="/become-reporter/apply"
        className="block w-full text-center py-4 px-6 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
      >
        Continue to Application
      </Link>
    </div>
  );
}
