import { Response } from 'express';
import { z } from 'zod';
import mongoose from 'mongoose';
import Booking from '../models/Booking';
import Class from '../models/Class';
import User from '../models/User';
import { ApiError } from '../utils/ApiError';
import { AuthRequest } from '../middleware/auth.middleware';
import { sendEmail, bookingConfirmationEmail } from '../services/email.service';

export const bookingSchema = z.object({
  classId: z.string().min(1, 'Class ID is required'),
});

export const bookClass = async (req: AuthRequest, res: Response): Promise<void> => {
  const { classId } = req.body;
  const userId = req.user!.userId;

  const gymClass = await Class.findById(classId);
  if (!gymClass) throw new ApiError(404, 'Class not found.');

  // Check capacity
  if (gymClass.currentBookings >= gymClass.capacity) {
    throw new ApiError(400, 'This class is fully booked.');
  }

  // Duplicate check (unique index handles this, but gives better error)
  const existing = await Booking.findOne({ userId, classId });
  if (existing) throw new ApiError(409, 'You have already booked this class.');

  // Atomic increment of currentBookings + create booking
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const booking = await Booking.create([{ userId, classId }], { session });
    await Class.findByIdAndUpdate(classId, { $inc: { currentBookings: 1 } }, { session });
    await session.commitTransaction();

    // Send confirmation email
    try {
      const user = await User.findById(userId);
      if (user) {
        await sendEmail({
          to: user.email,
          subject: '✅ Class Booking Confirmed — FitOps',
          html: bookingConfirmationEmail(user.name, gymClass.name, gymClass.scheduleTime),
        });
      }
    } catch (_err) {
      console.warn('Email send failed:', _err);
    }

    const populated = await Booking.findById(booking[0]._id).populate(
      'classId',
      'name scheduleTime capacity currentBookings'
    );
    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
};

export const getMyBookings = async (req: AuthRequest, res: Response): Promise<void> => {
  const bookings = await Booking.find({ userId: req.user!.userId, status: 'confirmed' })
    .populate({
      path: 'classId',
      select: 'name scheduleTime capacity currentBookings description',
      populate: { path: 'trainerId', select: 'name specialty' },
    })
    .sort({ bookedAt: -1 });

  res.json({ success: true, data: bookings });
};

export const cancelBooking = async (req: AuthRequest, res: Response): Promise<void> => {
  const booking = await Booking.findOne({ _id: req.params.id, userId: req.user!.userId });
  if (!booking) throw new ApiError(404, 'Booking not found.');
  if (booking.status === 'cancelled') throw new ApiError(400, 'Booking already cancelled.');

  booking.status = 'cancelled';
  await booking.save();
  await Class.findByIdAndUpdate(booking.classId, { $inc: { currentBookings: -1 } });

  res.json({ success: true, message: 'Booking cancelled.' });
};
