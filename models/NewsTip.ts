import mongoose, { Schema, Document, Model } from "mongoose";

export interface INewsTip extends Document {
  photo?: string;
  text: string;
  location?: string;
  user_id?: mongoose.Types.ObjectId;
  status: "pending" | "approved" | "rejected";
  created_at: Date;
}

const NewsTipSchema = new Schema<INewsTip>(
  {
    photo: { type: String },
    text: { type: String, required: true },
    location: { type: String },
    user_id: { type: Schema.Types.ObjectId, ref: "User" },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    created_at: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

NewsTipSchema.index({ status: 1 });

const NewsTip: Model<INewsTip> =
  mongoose.models.NewsTip ||
  mongoose.model<INewsTip>("NewsTip", NewsTipSchema);
export default NewsTip;
