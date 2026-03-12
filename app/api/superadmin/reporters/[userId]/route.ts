import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import ReporterCounter from "@/models/ReporterCounter";
import AdminLog from "@/models/AdminLog";
import mongoose from "mongoose";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const session = await auth();
  const user = session?.user as { role?: string; id?: string };
  if (user?.role !== "superadmin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  const { userId } = await params;
  const body = await req.json();
  const { action } = body;

  if (!["approve", "reject"].includes(action)) {
    return Response.json({ error: "Invalid action" }, { status: 400 });
  }

  await dbConnect();
  const target = await User.findById(userId);
  if (!target || target.status !== "pending_approval") {
    return Response.json({ error: "User not found or not pending" }, { status: 404 });
  }

  if (action === "reject") {
    await User.updateOne(
      { _id: userId },
      { $set: { status: "rejected", updated_at: new Date() } }
    );
    await AdminLog.create({
      action: "reporter_rejected",
      user_id: session?.user?.id,
      target_id: new mongoose.Types.ObjectId(userId),
      details: target.email,
    });
    return Response.json({ ok: true });
  }

  const counter = await ReporterCounter.findOneAndUpdate(
    {},
    { $inc: { seq: 1 } },
    { upsert: true, new: true }
  );
  const reporterId = `REP-${String(counter.seq).padStart(4, "0")}`;

  const now = new Date();
  const oneYear = new Date(now);
  oneYear.setFullYear(oneYear.getFullYear() + 1);

  await User.updateOne(
    { _id: userId },
    {
      $set: {
        status: "approved",
        reporter_id: reporterId,
        subscription_start: now,
        subscription_end: oneYear,
        updated_at: now,
      },
    }
  );

  await AdminLog.create({
    action: "reporter_approved",
    user_id: session?.user?.id,
    target_id: new mongoose.Types.ObjectId(userId),
    details: `${target.email} -> ${reporterId}`,
  });

  return Response.json({ ok: true });
}
