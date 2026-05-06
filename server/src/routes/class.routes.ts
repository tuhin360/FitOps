import { Router } from 'express';
import {
  getAllClasses,
  getClassById,
  createClass,
  updateClass,
  deleteClass,
  classSchema,
} from '../controllers/class.controller';
import { protect } from '../middleware/auth.middleware';
import { adminOnly } from '../middleware/admin.middleware';
import { validate } from '../middleware/validate.middleware';

const router = Router();

router.get('/', getAllClasses);
router.get('/:id', getClassById);
router.post('/', protect, adminOnly, validate(classSchema), createClass);
router.put('/:id', protect, adminOnly, validate(classSchema.partial()), updateClass);
router.delete('/:id', protect, adminOnly, deleteClass);

export default router;
