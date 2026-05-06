import { Request, Response } from 'express';
import { z } from 'zod';
import Class from '../models/Class';
import { ApiError } from '../utils/ApiError';

export const classSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  trainerId: z.string().min(1, 'Trainer is required'),
  scheduleTime: z.string().refine((v) => !isNaN(Date.parse(v)), { message: 'Invalid date' }),
  capacity: z.number().int().min(1),
});

export const getAllClasses = async (_req: Request, res: Response): Promise<void> => {
  const classes = await Class.find()
    .populate('trainerId', 'name specialty imageUrl')
    .sort({ scheduleTime: 1 });
  res.json({ success: true, data: classes });
};

export const getClassById = async (req: Request, res: Response): Promise<void> => {
  const gymClass = await Class.findById(req.params.id).populate('trainerId', 'name specialty imageUrl');
  if (!gymClass) throw new ApiError(404, 'Class not found.');
  res.json({ success: true, data: gymClass });
};

export const createClass = async (req: Request, res: Response): Promise<void> => {
  const gymClass = await Class.create(req.body);
  const populated = await gymClass.populate('trainerId', 'name specialty imageUrl');
  res.status(201).json({ success: true, data: populated });
};

export const updateClass = async (req: Request, res: Response): Promise<void> => {
  const gymClass = await Class.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('trainerId', 'name specialty imageUrl');
  if (!gymClass) throw new ApiError(404, 'Class not found.');
  res.json({ success: true, data: gymClass });
};

export const deleteClass = async (req: Request, res: Response): Promise<void> => {
  const gymClass = await Class.findByIdAndDelete(req.params.id);
  if (!gymClass) throw new ApiError(404, 'Class not found.');
  res.json({ success: true, message: 'Class deleted.' });
};
