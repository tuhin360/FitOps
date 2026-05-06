import { Response } from 'express';
import { z } from 'zod';
import Subscription from '../models/Subscription';
import MembershipPlan from '../models/MembershipPlan';
import User from '../models/User';
import { ApiError } from '../utils/ApiError';
import { AuthRequest } from '../middleware/auth.middleware';
import { sendEmail, subscriptionConfirmationEmail } from '../services/email.service';

export const subscriptionSchema = z.object({
  planId: z.string().min(1, 'Plan ID is required'),
});

export const createSubscription = async (req: AuthRequest, res: Response): Promise<void> => {
  const { planId } = req.body;
  const userId = req.user!.userId;

  const plan = await MembershipPlan.findById(planId);
  if (!plan || !plan.isActive) throw new ApiError(404, 'Membership plan not found or inactive.');

  // Check for active subscription
  const existing = await Subscription.findOne({ userId, status: 'active' });
  if (existing) throw new ApiError(409, 'You already have an active subscription.');

  const startDate = new Date();
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + plan.durationDays);

  const subscription = await Subscription.create({
    userId,
    planId,
    startDate,
    endDate,
    status: 'active',
  });

  // Send confirmation email
  try {
    const user = await User.findById(userId);
    if (user) {
      await sendEmail({
        to: user.email,
        subject: '🎉 Your FitOps Subscription is Active!',
        html: subscriptionConfirmationEmail(user.name, plan.name, endDate),
      });
    }
  } catch (_err) {
    // Email failure should not break the response
    console.warn('Email send failed:', _err);
  }

  const populated = await subscription.populate('planId', 'name price durationDays features');
  res.status(201).json({ success: true, data: populated });
};

export const getMySubscription = async (req: AuthRequest, res: Response): Promise<void> => {
  const subscription = await Subscription.findOne({
    userId: req.user!.userId,
    status: 'active',
  }).populate('planId', 'name price durationDays features');

  res.json({ success: true, data: subscription || null });
};
