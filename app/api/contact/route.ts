import { NextRequest } from "next/server";
import dbConnect from "@/lib/db";
import ContactSubmission from "@/models/ContactSubmission";

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();
  if (!name || !email || !message) {
    return Response.json({ error: "Name, email and message required" }, { status: 400 });
  }
  await dbConnect();
  await ContactSubmission.create({ name, email, message });
  return Response.json({ ok: true });
}
