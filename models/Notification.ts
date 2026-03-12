import mongoose, { Schema, Document, Model } from "mongoose";

export interface INotification extends Document {
  title: string;
  message: string;
  news_id?: mongoose.Types.ObjectId;
  sent_by: mongoose.Types.ObjectId;
  sent_at: Date;
  type: string;
}

const NotificationSchema = new Schema<INotification>(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    news_id: { type: Schema.Types.ObjectId, ref: "News" },
    sent_by: { type: Schema.Types.ObjectId, ref: "User", required: true },
    sent_at: { type: Date, default: Date.now },
    type: { type: String, default: "general" },
  },
  { timestamps: false }
);

const Notification: Model<INotification> =
  mongoose.models.Notification ||
  mongoose.model<INotification>("Notification", NotificationSchema);
export default Notification;
