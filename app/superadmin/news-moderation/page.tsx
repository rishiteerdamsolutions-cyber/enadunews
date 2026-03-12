import dbConnect from "@/lib/db";
import News from "@/models/News";
import Image from "next/image";
import { ModerationButtons } from "./ModerationButtons";

export default async function NewsModerationPage() {
  await dbConnect();
  const pending = await News.find({ status: "pending" })
    .sort({ created_at: -1 })
    .populate("admin_id", "name reporter_id district")
    .lean();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">News Moderation</h1>
      <div className="space-y-4">
        {pending.map((n) => (
          <div
            key={n._id.toString()}
            className="flex gap-4 p-4 rounded-xl bg-slate-800 border border-slate-700"
          >
            <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
              <Image
                src={n.image}
                alt=""
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white truncate" style={{ fontFamily: "var(--font-telugu), sans-serif" }}>
                {n.title_telugu}
              </h3>
              <p className="text-slate-400 text-sm truncate" style={{ fontFamily: "var(--font-telugu), sans-serif" }}>
                {n.description_telugu}
              </p>
              <p className="text-slate-500 text-xs mt-1">
                {(n.admin_id as { name?: string })?.name} • {n.district} • {new Date(n.created_at).toLocaleString()}
              </p>
            </div>
            <ModerationButtons newsId={n._id.toString()} />
          </div>
        ))}
      </div>
      {pending.length === 0 && (
        <p className="text-slate-500 py-8">No pending news.</p>
      )}
    </div>
  );
}
