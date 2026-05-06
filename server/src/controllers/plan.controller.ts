import { Request, Response } from 'express';
import { z } from 'zod';
import MembershipPlan from '../models/MembershipPlan';
import { ApiError } from '../utils/ApiError';

export const planSchema = z.object({
  name: z.string().min(2),
  price: z.number().min(0),
  durationDays: z.number().int().min(1),
  features: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
});

export const getAllPlans = async (_req: Request, res: Response): Promise<void> => {
  const plans = await MembershipPlan.find({ isActive: true }).sort({ price: 1 });
  res.json({ success: true, data: plans });
};

export const getAllPlansAdmin = async (_req: Request, res: Response): Promise<void> => {
  const plans = await MembershipPlan.find().sort({ createdAt: -1 });
  res.json({ success: true, data: plans });
};

export const createPlan = async (req: Request, res: Response): Promise<void> => {
  const plan = await MembershipPlan.create(req.body);
  res.status(201).json({ success: true, data: plan });
};

export const updatePlan = async (req: Request, res: Response): Promise<void> => {
  const plan = await MembershipPlan.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!plan) throw new ApiError(404, 'Plan not found.');
  res.json({ success: true, data: plan });
};

export const deletePlan = async (req: Request, res: Response): Promise<void> => {
  const plan = await MembershipPlan.findByIdAndDelete(req.params.id);
  if (!plan) throw new ApiError(404, 'Plan not found.');
  res.json({ success: true, message: 'Plan deleted.' });
};
