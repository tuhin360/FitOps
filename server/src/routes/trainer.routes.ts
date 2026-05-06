import { Router } from 'express';
import {
  getAllTrainers,
  createTrainer,
  updateTrainer,
  deleteTrainer,
  trainerSchema,
} from '../controllers/trainer.controller';
import { protect } from '../middleware/auth.middleware';
import { adminOnly } from '../middleware/admin.middleware';
import { validate } from '../middleware/validate.middleware';

const router = Router();

router.get('/', getAllTrainers);
router.post('/', protect, adminOnly, validate(trainerSchema), createTrainer);
router.put('/:id', protect, adminOnly, validate(trainerSchema.partial()), updateTrainer);
router.delete('/:id', protect, adminOnly, deleteTrainer);

export default router;
