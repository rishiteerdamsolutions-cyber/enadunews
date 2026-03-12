import dbConnect from "@/lib/db";
import User from "@/models/User";
import News from "@/models/News";
import Link from "next/link";

export default async function SuperAdminDashboard() {
  await dbConnect();

  const [
    totalReaders,
    totalReporters,
    pendingApps,
    pendingNews,
    approvedToday,
  ] = await Promise.all([
    User.countDocuments({ role: "reader" }),
    User.countDocuments({ role: "admin", status: "approved" }),
    User.countDocuments({ status: "pending_approval" }),
    News.countDocuments({ status: "pending" }),
    News.countDocuments({
      status: "approved",
      published_at: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0)),
      },
    }),
  ]);

  const mostViewed = await News.find({ status: "approved" })
    .sort({ views: -1 })
    .limit(5)
    .select("title_telugu views _id")
    .lean();

  const cards = [
    { label: "Total Readers", value: totalReaders },
    { label: "Total Reporters", value: totalReporters },
    { label: "Pending Applications", value: pendingApps, href: "/superadmin/reporters" },
    { label: "Pending News", value: pendingNews, href: "/superadmin/news-moderation" },
    { label: "Approved Today", value: approvedToday },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href || "#"}
            className={`block p-4 rounded-xl bg-slate-800 border border-slate-700 ${
              c.href ? "hover:border-blue-500" : "cursor-default"
            }`}
          >
            <p className="text-slate-400 text-sm">{c.label}</p>
            <p className="text-2xl font-bold text-white">{c.value}</p>
          </Link>
        ))}
      </div>
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Most Viewed News</h2>
        <ul className="space-y-2">
          {mostViewed.map((n: { _id: { toString: () => string }; title_telugu: string; views: number }) => (
            <li key={n._id.toString()} className="flex justify-between text-slate-300">
              <Link href={`/news/${n._id}`} className="hover:text-white truncate flex-1">
                {n.title_telugu}
              </Link>
              <span className="text-slate-500 ml-2">{n.views} views</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
