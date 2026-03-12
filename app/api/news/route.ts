import { NextRequest } from "next/server";
import dbConnect from "@/lib/db";
import News from "@/models/News";

export async function GET(req: NextRequest) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const district = searchParams.get("district");
  const breaking = searchParams.get("breaking");
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = { status: "approved" };
  if (category && category !== "Latest") {
    filter.category = category;
  }
  if (district) {
    filter.district = district;
  }
  if (breaking === "true") {
    filter.is_breaking = true;
  }

  const [news, total] = await Promise.all([
    News.find(filter)
      .sort({ published_at: -1, created_at: -1 })
      .skip(skip)
      .limit(limit)
      .populate("admin_id", "name reporter_id")
      .lean(),
    News.countDocuments(filter),
  ]);

  return Response.json({
    news: news.map((n) => ({
      ...n,
      id: n._id.toString(),
      admin_id: undefined,
      reporter: n.admin_id,
    })),
    total,
    page,
    hasMore: skip + news.length < total,
  });
}
