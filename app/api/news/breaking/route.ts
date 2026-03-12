import dbConnect from "@/lib/db";
import News from "@/models/News";

export async function GET() {
  await dbConnect();
  const news = await News.find({
    status: "approved",
    is_breaking: true,
  })
    .sort({ published_at: -1 })
    .limit(5)
    .select("title_telugu _id")
    .lean();
  return Response.json(
    news.map((n) => ({
      id: n._id.toString(),
      title: n.title_telugu,
      slug: n._id.toString(),
    }))
  );
}
