import { NextRequest } from "next/server";
import dbConnect from "@/lib/db";
import News from "@/models/News";
import mongoose from "mongoose";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await dbConnect();
  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return Response.json({ error: "Invalid ID" }, { status: 400 });
  }
  const news = await News.findOne({
    _id: id,
    status: "approved",
  })
    .populate("admin_id", "name reporter_id district")
    .lean();
  if (!news) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  await News.updateOne({ _id: id }, { $inc: { views: 1 } });
  return Response.json({
    ...news,
    id: news._id.toString(),
    views: (news.views || 0) + 1,
  });
}
