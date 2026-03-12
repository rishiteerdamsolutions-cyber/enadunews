import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import Notification from "@/models/Notification";

export async function POST(req: NextRequest) {
  const session = await auth();
  const user = session?.user as { role?: string; id?: string };
  if (user?.role !== "superadmin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  const { title, message } = await req.json();
  if (!title || !message) {
    return Response.json({ error: "Title and message required" }, { status: 400 });
  }

  await dbConnect();
  const users = await User.find({ "fcm_tokens.0": { $exists: true } }).select("fcm_tokens").lean();
  const tokens = users.flatMap((u) => u.fcm_tokens || []);

  await Notification.create({
    title,
    message,
    sent_by: user.id,
    type: "push",
  });

  // TODO: Send via Firebase Admin SDK when FIREBASE_* is configured
  if (tokens.length === 0) {
    return Response.json({ ok: true, sent: 0 });
  }

  return Response.json({ ok: true, tokensCount: tokens.length });
}
