import mongoose, { Schema, Document, Model } from "mongoose";

export interface INews extends Document {
  title_telugu: string;
  description_telugu: string;
  image: string;
  category: string;
  district: string;
  admin_id: mongoose.Types.ObjectId;
  status: "pending" | "approved" | "rejected";
  views: number;
  shares: number;
  bookmarks: number;
  is_breaking: boolean;
  is_top_story: boolean;
  published_at?: Date;
  created_at: Date;
  updated_at: Date;
}

const NewsSchema = new Schema<INews>(
  {
    title_telugu: { type: String, required: true },
    description_telugu: { type: String, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true },
    district: { type: String, required: true },
    admin_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    views: { type: Number, default: 0 },
    shares: { type: Number, default: 0 },
    bookmarks: { type: Number, default: 0 },
    is_breaking: { type: Boolean, default: false },
    is_top_story: { type: Boolean, default: false },
    published_at: { type: Date },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

NewsSchema.index({ status: 1, published_at: -1 });
NewsSchema.index({ category: 1 });
NewsSchema.index({ district: 1 });
NewsSchema.index({ admin_id: 1 });
NewsSchema.index({ title_telugu: 1 }, { unique: false });

const News: Model<INews> =
  mongoose.models.News || mongoose.model<INews>("News", NewsSchema);
export default News;
