import { Request, Response } from 'express';
import User from '../models/User';
import Booking from '../models/Booking';
import Subscription from '../models/Subscription';
import Class from '../models/Class';
import Trainer from '../models/Trainer';
import MembershipPlan from '../models/MembershipPlan';

export const getAnalytics = async (_req: Request, res: Response): Promise<void> => {
  const [
    totalUsers,
    totalBookings,
    totalClasses,
    totalTrainers,
    activeSubscriptions,
    totalRevenue,
    recentUsers,
  ] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    Booking.countDocuments({ status: 'confirmed' }),
    Class.countDocuments(),
    Trainer.countDocuments(),
    Subscription.countDocuments({ status: 'active' }),
    Subscription.aggregate([
      { $match: { status: 'active' } },
      { $lookup: { from: 'membershipplans', localField: 'planId', foreignField: '_id', as: 'plan' } },
      { $unwind: '$plan' },
      { $group: { _id: null, total: { $sum: '$plan.price' } } },
    ]),
    User.find({ role: 'user' }).sort({ createdAt: -1 }).limit(5).select('name email createdAt'),
  ]);

  res.json({
    success: true,
    data: {
      totalUsers,
      totalBookings,
      totalClasses,
      totalTrainers,
      activeSubscriptions,
      totalRevenue: recentUsers.length > 0 ? (totalRevenue[0]?.total ?? 0) : 0,
      recentUsers,
    },
  });
};

export const getAllUsers = async (_req: Request, res: Response): Promise<void> => {
  const users = await User.find({ role: 'user' }).sort({ createdAt: -1 });
  res.json({ success: true, data: users });
};

export const getAllBookings = async (_req: Request, res: Response): Promise<void> => {
  const bookings = await Booking.find()
    .populate('userId', 'name email')
    .populate('classId', 'name scheduleTime')
    .sort({ bookedAt: -1 });
  res.json({ success: true, data: bookings });
};

export const getAllSubscriptions = async (_req: Request, res: Response): Promise<void> => {
  const subs = await Subscription.find()
    .populate('userId', 'name email')
    .populate('planId', 'name price')
    .sort({ createdAt: -1 });
  res.json({ success: true, data: subs });
};

export const getPlansWithStats = async (_req: Request, res: Response): Promise<void> => {
  const plans = await MembershipPlan.find();
  const stats = await Subscription.aggregate([
    { $group: { _id: '$planId', count: { $sum: 1 } } },
  ]);
  const statsMap = new Map(stats.map((s) => [s._id.toString(), s.count]));
  const data = plans.map((p) => ({ ...p.toObject(), subscriberCount: statsMap.get(p._id.toString()) || 0 }));
  res.json({ success: true, data });
};
