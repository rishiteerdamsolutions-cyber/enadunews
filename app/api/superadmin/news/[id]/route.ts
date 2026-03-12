import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import News from "@/models/News";
import AdminLog from "@/models/AdminLog";
import mongoose from "mongoose";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  const user = session?.user as { role?: string; id?: string };
  if (user?.role !== "superadmin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const body = await req.json();
  const { action } = body;

  if (!["approve", "reject"].includes(action)) {
    return Response.json({ error: "Invalid action" }, { status: 400 });
  }

  await dbConnect();
  const news = await News.findById(id);
  if (!news || news.status !== "pending") {
    return Response.json({ error: "Not found or not pending" }, { status: 404 });
  }

  const update: Record<string, unknown> =
    action === "approve"
      ? {
          status: "approved",
          published_at: new Date(),
          updated_at: new Date(),
        }
      : {
          status: "rejected",
          updated_at: new Date(),
        };

  await News.updateOne({ _id: id }, { $set: update });

  const adminId = user.id ? new mongoose.Types.ObjectId(user.id) : undefined;
  if (adminId) {
  await AdminLog.create({
    action: `news_${action}d`,
    user_id: adminId,
    target_id: news._id,
    details: news.title_telugu,
  });
  }

  return Response.json({ ok: true });
}
