import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import Payment from "@/models/Payment";
import { REPORTER_FEE } from "@/lib/config";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { fullName, phone, district, state, address, experience, photo } = body;

  if (!fullName || !phone || !district || !state || !address || !photo) {
    return Response.json(
      { error: "Full name, phone, district, state, address and photo are required" },
      { status: 400 }
    );
  }

  await dbConnect();
  const user = await User.findOne({ email: session.user.email });
  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }
  if (user.role === "admin" || user.role === "superadmin") {
    return Response.json({ error: "Already a reporter" }, { status: 400 });
  }

  await User.updateOne(
    { _id: user._id },
    {
      $set: {
        name: fullName,
        phone,
        district,
        state,
        address,
        experience: experience || "",
        role: "admin",
        status: "pending_payment",
        updated_at: new Date(),
      },
    }
  );

  const appId = process.env.CASHFREE_APP_ID;
  const secretKey = process.env.CASHFREE_SECRET_KEY;
  if (!appId || !secretKey) {
    return Response.json(
      { error: "Payment gateway not configured" },
      { status: 500 }
    );
  }

  const orderId = `ORD-${Date.now()}-${user._id}`;
  const base = process.env.NEXTAUTH_URL || "http://localhost:3000";

  const cashfreeRes = await fetch("https://api.cashfree.com/pg/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-version": "2023-08-01",
      "x-client-id": appId,
      "x-client-secret": secretKey,
    },
    body: JSON.stringify({
      order_id: orderId,
      order_amount: REPORTER_FEE,
      order_currency: "INR",
      customer_details: {
        customer_id: user._id.toString(),
        customer_email: user.email,
        customer_phone: phone,
      },
      order_meta: {
        return_url: `${base}/admin/dashboard?payment=success`,
        notify_url: `${base}/api/webhooks/cashfree`,
      },
    }),
  });

  const cfData = await cashfreeRes.json();
  if (cfData.message !== "Order created successfully" && !cfData.payment_session_id) {
    await User.updateOne(
      { _id: user._id },
      { $set: { role: "reader", status: "approved" } }
    );
    return Response.json(
      { error: cfData.message || "Payment creation failed" },
      { status: 500 }
    );
  }

  await Payment.create({
    user_id: user._id,
    amount: REPORTER_FEE,
    gateway: "cashfree",
    order_id: orderId,
    status: "created",
  });

  return Response.json({
    paymentUrl: cfData.payment_link || `https://pay.cashfree.com/?order_id=${orderId}`,
    orderId,
  });
}
