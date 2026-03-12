import { notFound } from "next/navigation";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export default async function VerifyPage({
  params,
}: {
  params: Promise<{ reporterId: string }>;
}) {
  const { reporterId } = await params;
  await dbConnect();
  const user = await User.findOne({
    reporter_id: reporterId,
    role: "admin",
    status: "approved",
  }).lean();

  if (!user) notFound();

  const valid = user.subscription_end && new Date(user.subscription_end) > new Date();

  return (
    <div className="max-w-md mx-auto p-8 text-center">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-slate-200 dark:border-slate-700">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Reporter Verification
        </h1>
        <div className="space-y-4 text-left">
          <div>
            <p className="text-sm text-slate-500">Name</p>
            <p className="font-semibold text-slate-900 dark:text-white" style={{ fontFamily: "var(--font-telugu), sans-serif" }}>
              {user.name}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Reporter ID</p>
            <p className="font-mono font-semibold text-blue-600">{user.reporter_id}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">District</p>
            <p className="font-semibold text-slate-900 dark:text-white">{user.district || "-"}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Status</p>
            <p className={`font-semibold ${valid ? "text-green-600" : "text-amber-600"}`}>
              {valid ? "Active" : "Expired"}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Validity</p>
            <p className="font-semibold text-slate-900 dark:text-white">
              {user.subscription_end
                ? new Date(user.subscription_end).toLocaleDateString()
                : "-"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
