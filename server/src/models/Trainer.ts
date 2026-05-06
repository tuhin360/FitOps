import mongoose, { Document, Schema } from 'mongoose';

export interface ITrainer extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  specialty: string;
  bio: string;
  imageUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

const trainerSchema = new Schema<ITrainer>(
  {
    name: { type: String, required: true, trim: true },
    specialty: { type: String, required: true, trim: true },
    bio: { type: String, required: true },
    imageUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model<ITrainer>('Trainer', trainerSchema);
