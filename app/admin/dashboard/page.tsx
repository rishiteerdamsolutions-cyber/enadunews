import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import dbConnect from "@/lib/db";
import News from "@/models/News";
import User from "@/models/User";

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session?.user?.email) redirect("/auth/signin");

  await dbConnect();
  const user = await User.findOne({ email: session.user.email });
  if (!user || (user.role !== "admin" && user.role !== "superadmin")) {
    redirect("/become-reporter");
  }

  if (user.status === "pending_payment") {
    return (
      <div className="max-w-lg mx-auto p-6">
        <div className="bg-amber-500/20 border border-amber-500/50 rounded-xl p-6 text-center">
          <h2 className="text-xl font-bold text-amber-700 dark:text-amber-400 mb-2">
            Complete Your Payment
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Please complete the platform fee payment to proceed with your reporter application.
          </p>
          <Link
            href="/become-reporter/apply"
            className="inline-block px-6 py-3 rounded-lg bg-amber-600 text-white font-semibold hover:bg-amber-700"
          >
            Pay Now
          </Link>
        </div>
      </div>
    );
  }

  if (user.status === "pending_approval") {
    return (
      <div className="max-w-lg mx-auto p-6">
        <div className="bg-blue-500/20 border border-blue-500/50 rounded-xl p-6 text-center">
          <h2 className="text-xl font-bold text-blue-700 dark:text-blue-400 mb-2">
            Application Under Review
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Your reporter application is under review. You will be notified once approved. News submission is disabled until then.
          </p>
        </div>
      </div>
    );
  }

  if (user.status === "rejected") {
    return (
      <div className="max-w-lg mx-auto p-6">
        <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6 text-center">
          <h2 className="text-xl font-bold text-red-700 dark:text-red-400 mb-2">
            Application Rejected
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Your reporter application was not approved. Please contact support for more information.
          </p>
        </div>
      </div>
    );
  }

  // Approved - show full dashboard
  const myNews = await News.find({ admin_id: user._id })
    .sort({ created_at: -1 })
    .limit(10)
    .lean();
  const pendingCount = await News.countDocuments({
    admin_id: user._id,
    status: "pending",
  });
  const approvedCount = await News.countDocuments({
    admin_id: user._id,
    status: "approved",
  });

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Welcome, {user.name}
      </h1>
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Pending</p>
          <p className="text-2xl font-bold">{pendingCount}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">Approved</p>
          <p className="text-2xl font-bold">{approvedCount}</p>
        </div>
      </div>
      <div className="flex gap-4 mb-6">
        <Link
          href="/admin/submit-news"
          className="flex-1 py-3 rounded-xl bg-blue-600 text-white text-center font-semibold hover:bg-blue-700"
        >
          Submit News
        </Link>
        <Link
          href="/admin/generate-card"
          className="flex-1 py-3 rounded-xl bg-slate-600 text-white text-center font-semibold hover:bg-slate-700"
        >
          Generate Card
        </Link>
      </div>
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
        My Recent News
      </h2>
      <ul className="space-y-2">
        {myNews.map((n: { _id: { toString: () => string }; title_telugu: string; status: string }) => (
          <li key={n._id.toString()} className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-700">
            <Link href={`/news/${n._id}`} className="text-slate-700 dark:text-slate-300 hover:underline truncate flex-1">
              {n.title_telugu}
            </Link>
            <span className={`text-xs px-2 py-0.5 rounded ${
              n.status === "approved" ? "bg-green-500/20 text-green-600" :
              n.status === "rejected" ? "bg-red-500/20 text-red-600" :
              "bg-amber-500/20 text-amber-600"
            }`}>
              {n.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
