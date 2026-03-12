import dbConnect from "@/lib/db";
import User from "@/models/User";
import Payment from "@/models/Payment";
import { ApproveRejectButtons } from "./ApproveRejectButtons";

export default async function ReportersPage() {
  await dbConnect();
  const applicants = await User.find({
    role: "admin",
    status: "pending_approval",
  })
    .sort({ updated_at: -1 })
    .lean();

  const withPayment = await Promise.all(
    applicants.map(async (u) => {
      const pay = await Payment.findOne({
        user_id: u._id,
        status: "paid",
      }).lean();
      return { ...u, paid: !!pay };
    })
  );

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">
        Reporter Applications
      </h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400 text-sm">
              <th className="pb-3">Name</th>
              <th className="pb-3">Email</th>
              <th className="pb-3">District</th>
              <th className="pb-3">Payment</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {withPayment.map((u) => (
              <tr key={u._id.toString()} className="border-b border-slate-700/50">
                <td className="py-3 text-white">{u.name}</td>
                <td className="py-3 text-slate-300">{u.email}</td>
                <td className="py-3 text-slate-300">{u.district}</td>
                <td className="py-3">
                  <span
                    className={`px-2 py-0.5 rounded text-xs ${
                      u.paid ? "bg-green-500/20 text-green-400" : "bg-amber-500/20 text-amber-400"
                    }`}
                  >
                    {u.paid ? "Paid" : "Pending"}
                  </span>
                </td>
                <td className="py-3 text-slate-500 text-sm">
                  {new Date(u.created_at).toLocaleDateString()}
                </td>
                <td className="py-3">
                  {u.paid && <ApproveRejectButtons userId={String(u._id)} />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {applicants.length === 0 && (
        <p className="text-slate-500 py-8">No pending applications.</p>
      )}
    </div>
  );
}
