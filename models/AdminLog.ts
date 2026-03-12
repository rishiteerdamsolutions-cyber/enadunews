import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAdminLog extends Document {
  action: string;
  user_id: mongoose.Types.ObjectId;
  target_id?: mongoose.Types.ObjectId;
  details?: string;
  created_at: Date;
}

const AdminLogSchema = new Schema<IAdminLog>(
  {
    action: { type: String, required: true },
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    target_id: { type: Schema.Types.ObjectId },
    details: { type: String },
    created_at: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

AdminLogSchema.index({ created_at: -1 });

const AdminLog: Model<IAdminLog> =
  mongoose.models.AdminLog ||
  mongoose.model<IAdminLog>("AdminLog", AdminLogSchema);
export default AdminLog;
