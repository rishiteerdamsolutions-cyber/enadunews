import mongoose, { Schema, Document, Model } from "mongoose";

export interface IReporterCounter extends Document {
  seq: number;
}

const ReporterCounterSchema = new Schema<IReporterCounter>({
  seq: { type: Number, default: 0 },
});

const ReporterCounter: Model<IReporterCounter> =
  mongoose.models.ReporterCounter ||
  mongoose.model<IReporterCounter>("ReporterCounter", ReporterCounterSchema);
export default ReporterCounter;
