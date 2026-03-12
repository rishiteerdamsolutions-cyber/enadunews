import dbConnect from "@/lib/db";
import User from "@/models/User";
import News from "@/models/News";

export default async function ManageReportersPage() {
  await dbConnect();
  const reporters = await User.find({
    role: "admin",
    status: "approved",
  })
    .sort({ updated_at: -1 })
    .lean();

  const withStats = await Promise.all(
    reporters.map(async (r) => {
      const [total, approved] = await Promise.all([
        News.countDocuments({ admin_id: r._id }),
        News.countDocuments({ admin_id: r._id, status: "approved" }),
      ]);
      return { ...r, totalNews: total, approvedNews: approved };
    })
  );

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Manage Reporters</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400 text-sm">
              <th className="pb-3">ID</th>
              <th className="pb-3">Name</th>
              <th className="pb-3">District</th>
              <th className="pb-3">News</th>
              <th className="pb-3">Approved</th>
              <th className="pb-3">Valid Until</th>
            </tr>
          </thead>
          <tbody>
            {withStats.map((r) => (
              <tr key={String(r._id)} className="border-b border-slate-700/50">
                <td className="py-3 font-mono text-blue-400">{r.reporter_id || "-"}</td>
                <td className="py-3 text-white">{r.name}</td>
                <td className="py-3 text-slate-300">{r.district || "-"}</td>
                <td className="py-3 text-slate-300">{r.totalNews}</td>
                <td className="py-3 text-slate-300">{r.approvedNews}</td>
                <td className="py-3 text-slate-500 text-sm">
                  {r.subscription_end
                    ? new Date(r.subscription_end).toLocaleDateString()
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {reporters.length === 0 && (
        <p className="text-slate-500 py-8">No reporters.</p>
      )}
    </div>
  );
}
