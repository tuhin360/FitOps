import { Router } from 'express';
import {
  bookClass,
  getMyBookings,
  cancelBooking,
  bookingSchema,
} from '../controllers/booking.controller';
import { protect } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';

const router = Router();

router.post('/', protect, validate(bookingSchema), bookClass);
router.get('/me', protect, getMyBookings);
router.patch('/:id/cancel', protect, cancelBooking);

export default router;
