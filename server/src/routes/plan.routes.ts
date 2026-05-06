import { Router } from 'express';
import {
  getAllPlans,
  getAllPlansAdmin,
  createPlan,
  updatePlan,
  deletePlan,
  planSchema,
} from '../controllers/plan.controller';
import { protect } from '../middleware/auth.middleware';
import { adminOnly } from '../middleware/admin.middleware';
import { validate } from '../middleware/validate.middleware';

const router = Router();

router.get('/', getAllPlans);
router.get('/admin', protect, adminOnly, getAllPlansAdmin);
router.post('/', protect, adminOnly, validate(planSchema), createPlan);
router.put('/:id', protect, adminOnly, validate(planSchema.partial()), updatePlan);
router.delete('/:id', protect, adminOnly, deletePlan);

export default router;
