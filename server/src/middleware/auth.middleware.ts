import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { ApiError } from '../utils/ApiError';
import User from '../models/User';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: string;
  };
}

export const protect = async (req: AuthRequest, _res: Response, next: NextFunction): Promise<void> => {
  try {
    const token =
      req.cookies?.token ||
      (req.headers.authorization?.startsWith('Bearer ')
        ? req.headers.authorization.split(' ')[1]
        : undefined);

    if (!token) {
      throw new ApiError(401, 'Not authenticated. Please log in.');
    }

    const decoded = verifyToken(token);

    // Confirm user still exists
    const user = await User.findById(decoded.userId).select('_id role');
    if (!user) {
      throw new ApiError(401, 'User no longer exists.');
    }

    req.user = { userId: decoded.userId, role: decoded.role };
    next();
  } catch (err) {
    next(err);
  }
};
