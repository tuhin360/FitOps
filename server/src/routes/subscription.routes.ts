import { Router } from 'express';
import {
  createSubscription,
  getMySubscription,
  subscriptionSchema,
} from '../controllers/subscription.controller';
import { protect } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';

const router = Router();

router.post('/', protect, validate(subscriptionSchema), createSubscription);
router.get('/me', protect, getMySubscription);

export default router;
