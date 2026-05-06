import mongoose, { Document, Schema } from 'mongoose';

export interface IClass extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  description: string;
  trainerId: mongoose.Types.ObjectId;
  scheduleTime: Date;
  capacity: number;
  currentBookings: number;
  createdAt: Date;
  updatedAt: Date;
}

const classSchema = new Schema<IClass>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    trainerId: { type: Schema.Types.ObjectId, ref: 'Trainer', required: true },
    scheduleTime: { type: Date, required: true },
    capacity: { type: Number, required: true, min: 1 },
    currentBookings: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<IClass>('Class', classSchema);
