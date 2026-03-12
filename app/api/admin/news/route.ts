import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import News from "@/models/News";
import User from "@/models/User";
import { NEWS_LIMITS } from "@/lib/config";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const user = await User.findOne({ email: session.user.email });
  if (!user || user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  if (user.status !== "approved") {
    return Response.json(
      { error: "Your reporter account is not approved yet" },
      { status: 403 }
    );
  }

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayCount = await News.countDocuments({
    admin_id: user._id,
    created_at: { $gte: todayStart },
  });
  if (todayCount >= NEWS_LIMITS.submissionsPerDay) {
    return Response.json(
      { error: `Max ${NEWS_LIMITS.submissionsPerDay} submissions per day` },
      { status: 429 }
    );
  }

  const fd = await req.formData();
  const title = (fd.get("title") as string)?.trim();
  const description = (fd.get("description") as string)?.trim();
  const category = fd.get("category") as string;
  const district = fd.get("district") as string;
  const imageFile = fd.get("image") as File;

  if (!title || !description || !category || !district || !imageFile) {
    return Response.json(
      { error: "Title, description, category, district and image are required" },
      { status: 400 }
    );
  }
  if (title.length > NEWS_LIMITS.titleMax) {
    return Response.json(
      { error: `Title max ${NEWS_LIMITS.titleMax} characters` },
      { status: 400 }
    );
  }
  if (description.length > NEWS_LIMITS.descriptionMax) {
    return Response.json(
      { error: `Description max ${NEWS_LIMITS.descriptionMax} characters` },
      { status: 400 }
    );
  }

  const dup = await News.findOne({ title_telugu: title });
  if (dup) {
    return Response.json(
      { error: "A news with this title already exists" },
      { status: 400 }
    );
  }

  const bytes = await imageFile.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const base64 = `data:${imageFile.type};base64,${buffer.toString("base64")}`;

  await News.create({
    title_telugu: title,
    description_telugu: description,
    image: base64,
    category,
    district,
    admin_id: user._id,
    status: "pending",
  });

  return Response.json({ ok: true });
}
