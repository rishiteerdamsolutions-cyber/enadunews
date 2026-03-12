import dbConnect from "@/lib/db";
import News from "@/models/News";

export default async function AnalyticsPage() {
  await dbConnect();

  const [byDistrict, byCategory, topReporters] = await Promise.all([
    News.aggregate([
      { $match: { status: "approved" } },
      { $group: { _id: "$district", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]),
    News.aggregate([
      { $match: { status: "approved" } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
    News.aggregate([
      { $match: { status: "approved" } },
      { $group: { _id: "$admin_id", count: { $sum: 1 }, views: { $sum: "$views" } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
      { $unwind: "$user" },
      { $project: { name: "$user.name", district: "$user.district", count: 1, views: 1 } },
    ]),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Analytics</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <h2 className="text-lg font-semibold text-white mb-4">News by District</h2>
          <ul className="space-y-2">
            {byDistrict.map((d: { _id: string; count: number }) => (
              <li key={d._id} className="flex justify-between text-slate-300">
                <span>{d._id}</span>
                <span>{d.count}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <h2 className="text-lg font-semibold text-white mb-4">News by Category</h2>
          <ul className="space-y-2">
            {byCategory.map((c: { _id: string; count: number }) => (
              <li key={c._id} className="flex justify-between text-slate-300">
                <span>{c._id}</span>
                <span>{c.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-6 bg-slate-800 rounded-xl border border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Top Reporters</h2>
        <ul className="space-y-2">
          {topReporters.map((r: { name: string; district: string; count: number; views: number }, i: number) => (
            <li key={i} className="flex justify-between text-slate-300">
              <span>{r.name} ({r.district})</span>
              <span>{r.count} news, {r.views} views</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
