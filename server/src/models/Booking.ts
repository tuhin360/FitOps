import mongoose, { Document, Schema } from 'mongoose';

export type BookingStatus = 'confirmed' | 'cancelled';

export interface IBooking extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  classId: mongoose.Types.ObjectId;
  status: BookingStatus;
  bookedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    classId: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
    status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
    bookedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Prevent duplicate bookings
bookingSchema.index({ userId: 1, classId: 1 }, { unique: true });

export default mongoose.model<IBooking>('Booking', bookingSchema);
