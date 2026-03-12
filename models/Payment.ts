import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPayment extends Document {
  user_id: mongoose.Types.ObjectId;
  amount: number;
  gateway: string;
  order_id: string;
  transaction_id?: string;
  status: string;
  created_at: Date;
}

const PaymentSchema = new Schema<IPayment>(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    gateway: { type: String, default: "cashfree" },
    order_id: { type: String, required: true },
    transaction_id: { type: String },
    status: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

PaymentSchema.index({ user_id: 1 });
PaymentSchema.index({ order_id: 1 });

const Payment: Model<IPayment> =
  mongoose.models.Payment || mongoose.model<IPayment>("Payment", PaymentSchema);
export default Payment;
