import { NextRequest } from "next/server";
import crypto from "crypto";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import Payment from "@/models/Payment";

function verifySignature(payload: string, signature: string, secret: string): boolean {
  const expected = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64");
  return crypto.timingSafeEqual(
    Buffer.from(signature, "base64"),
    Buffer.from(expected, "base64")
  );
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-webhook-signature") || "";
  const secret = process.env.CASHFREE_WEBHOOK_SECRET;

  if (!secret) {
    return Response.json({ error: "Webhook secret not set" }, { status: 500 });
  }
  if (!verifySignature(rawBody, signature, secret)) {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }

  const data = JSON.parse(rawBody);
  const { order_id, order_status } = data;

  if (order_status !== "PAID") return Response.json({ ok: true });

  await dbConnect();
  const payment = await Payment.findOne({ order_id });
  if (!payment) return Response.json({ ok: true });

  await Payment.updateOne(
    { order_id },
    {
      $set: {
        status: "paid",
        transaction_id: data.cf_payment_id || data.payment_id,
      },
    }
  );

  const now = new Date();
  const oneYearLater = new Date(now);
  oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);

  await User.updateOne(
    { _id: payment.user_id },
    {
      $set: {
        status: "pending_approval",
        subscription_start: now,
        subscription_end: oneYearLater,
        updated_at: now,
      },
    }
  );

  return Response.json({ ok: true });
}
