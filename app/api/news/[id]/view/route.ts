import { NextRequest } from "next/server";
import dbConnect from "@/lib/db";
import News from "@/models/News";
import mongoose from "mongoose";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await dbConnect();
  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return Response.json({ error: "Invalid ID" }, { status: 400 });
  }
  await News.updateOne({ _id: id }, { $inc: { views: 1 } });
  return Response.json({ ok: true });
}
