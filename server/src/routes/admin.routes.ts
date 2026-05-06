import { Router } from 'express';
import {
  getAnalytics,
  getAllUsers,
  getAllBookings,
  getAllSubscriptions,
  getPlansWithStats,
} from '../controllers/admin.controller';
import { protect } from '../middleware/auth.middleware';
import { adminOnly } from '../middleware/admin.middleware';

const router = Router();

router.use(protect, adminOnly);

router.get('/analytics', getAnalytics);
router.get('/users', getAllUsers);
router.get('/bookings', getAllBookings);
router.get('/subscriptions', getAllSubscriptions);
router.get('/plans-stats', getPlansWithStats);

export default router;
