import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { jsPDF } from "jspdf";
import QRCode from "qrcode";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { photo } = await req.json();
  if (!photo || !photo.startsWith("data:image")) {
    return Response.json({ error: "Photo is required" }, { status: 400 });
  }

  await dbConnect();
  const user = await User.findOne({ email: session.user.email });
  if (!user || user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  if (user.status !== "approved" || !user.reporter_id) {
    return Response.json(
      { error: "Reporter ID not assigned. Get approved first." },
      { status: 403 }
    );
  }

  const base =
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : process.env.NEXTAUTH_URL || "http://localhost:3000";
  const verifyUrl = `${base}/verify/${user.reporter_id}`;

  const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
    width: 120,
    margin: 1,
  });

  const doc = new jsPDF({ format: [240, 360] });
  const w = doc.internal.pageSize.getWidth();

  doc.setFillColor(30, 64, 175);
  doc.rect(0, 0, w, 40, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text("E Nadu News", w / 2, 25, { align: "center" });
  doc.text("Reporter ID Card", w / 2, 35, { align: "center" });

  doc.setTextColor(0, 0, 0);
  if (photo) {
    doc.addImage(photo, "JPEG", 15, 50, 50, 60);
  }
  doc.setFontSize(10);
  doc.text("Name:", 75, 55);
  doc.text(user.name, 75, 62);
  doc.text("ID:", 75, 72);
  doc.text(user.reporter_id, 75, 79);
  doc.text("District:", 75, 89);
  doc.text(user.district || "-", 75, 96);
  doc.text("Validity:", 75, 106);
  doc.text(
    user.subscription_end
      ? new Date(user.subscription_end).toLocaleDateString()
      : "-",
    75,
    113
  );

  doc.addImage(qrDataUrl, "PNG", w - 55, 50, 45, 45);
  doc.setFontSize(8);
  doc.text("Scan to verify", w - 32, 100, { align: "center" });

  const buf = doc.output("arraybuffer");

  return new Response(buf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=reporter-card.pdf",
    },
  });
}
