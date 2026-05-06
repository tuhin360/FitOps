import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction): void => {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  // Mongoose duplicate key
  if ((err as any).code === 11000) {
    const field = Object.keys((err as any).keyValue || {})[0] || 'field';
    res.status(400).json({
      success: false,
      message: `Duplicate value for ${field}. Please use another value.`,
    });
    return;
  }

  // Mongoose cast error
  if (err.name === 'CastError') {
    res.status(400).json({ success: false, message: 'Invalid resource ID.' });
    return;
  }

  console.error('UNHANDLED ERROR:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error.',
  });
};

export default errorHandler;
