import { Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { AuthRequest } from './auth.middleware';

export const adminOnly = (req: AuthRequest, _res: Response, next: NextFunction): void => {
  if (req.user?.role !== 'admin') {
    return next(new ApiError(403, 'Access denied. Admins only.'));
  }
  next();
};
