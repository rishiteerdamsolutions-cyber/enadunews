import { NextRequest } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/lib/db";
import NewsTip from "@/models/NewsTip";
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const fd = await req.formData();
  const text = (fd.get("text") as string)?.trim();
  if (!text) {
    return Response.json({ error: "Text is required" }, { status: 400 });
  }

  const session = await auth();
  let userId = null;
  if (session?.user?.id) userId = session.user.id;

  const photoFile = fd.get("photo") as File | null;
  let photo: string | undefined;
  if (photoFile && photoFile.size > 0) {
    const buf = await photoFile.arrayBuffer();
    photo = `data:${photoFile.type};base64,${Buffer.from(buf).toString("base64")}`;
  }

  await dbConnect();
  await NewsTip.create({
    text,
    location: (fd.get("location") as string) || undefined,
    photo,
    ...(userId && { user_id: new mongoose.Types.ObjectId(userId) }),
    status: "pending",
  });

  return Response.json({ ok: true });
}
