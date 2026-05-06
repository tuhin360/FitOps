import { Request, Response } from 'express';
import { z } from 'zod';
import Trainer from '../models/Trainer';
import { ApiError } from '../utils/ApiError';

export const trainerSchema = z.object({
  name: z.string().min(2),
  specialty: z.string().min(2),
  bio: z.string().min(10),
  imageUrl: z.string().url().optional().or(z.literal('')),
});

export const getAllTrainers = async (_req: Request, res: Response): Promise<void> => {
  const trainers = await Trainer.find().sort({ createdAt: -1 });
  res.json({ success: true, data: trainers });
};

export const createTrainer = async (req: Request, res: Response): Promise<void> => {
  const trainer = await Trainer.create(req.body);
  res.status(201).json({ success: true, data: trainer });
};

export const updateTrainer = async (req: Request, res: Response): Promise<void> => {
  const trainer = await Trainer.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!trainer) throw new ApiError(404, 'Trainer not found.');
  res.json({ success: true, data: trainer });
};

export const deleteTrainer = async (req: Request, res: Response): Promise<void> => {
  const trainer = await Trainer.findByIdAndDelete(req.params.id);
  if (!trainer) throw new ApiError(404, 'Trainer not found.');
  res.json({ success: true, message: 'Trainer deleted.' });
};
