import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ApiError } from '../utils/ApiError';

export const validate =
  (schema: ZodSchema) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    try {
      schema.parse(req.body);
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const messages = err.issues
          .map((issue) => `${issue.path.map(String).join('.')}: ${issue.message}`)
          .join(', ');
        return next(new ApiError(400, messages));
      }
      next(err);
    }
  };
