import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  google_id?: string;
  image?: string;
  phone?: string;
  district?: string;
  state?: string;
  address?: string;
  experience?: string;
  role: "reader" | "admin" | "superadmin";
  status: "pending_payment" | "pending_approval" | "approved" | "rejected";
  reporter_id?: string;
  subscription_start?: Date;
  subscription_end?: Date;
  fcm_tokens: string[];
  invited_by?: mongoose.Types.ObjectId;
  created_at: Date;
  updated_at: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    google_id: { type: String, sparse: true },
    image: { type: String },
    phone: { type: String },
    district: { type: String },
    state: { type: String },
    address: { type: String },
    experience: { type: String },
    role: { type: String, enum: ["reader", "admin", "superadmin"], default: "reader" },
    status: {
      type: String,
      enum: ["pending_payment", "pending_approval", "approved", "rejected"],
      default: "approved",
    },
    reporter_id: { type: String, sparse: true },
    subscription_start: { type: Date },
    subscription_end: { type: Date },
    fcm_tokens: [{ type: String }],
    invited_by: { type: Schema.Types.ObjectId, ref: "User" },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

UserSchema.index({ email: 1 });
UserSchema.index({ google_id: 1 });
UserSchema.index({ reporter_id: 1 });
UserSchema.index({ role: 1, status: 1 });

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
export default User;
