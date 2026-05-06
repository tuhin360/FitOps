import mongoose, { Document, Schema } from 'mongoose';

export interface IMembershipPlan extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  price: number;
  durationDays: number;
  features: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const membershipPlanSchema = new Schema<IMembershipPlan>(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    durationDays: { type: Number, required: true, min: 1 },
    features: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model<IMembershipPlan>('MembershipPlan', membershipPlanSchema);
