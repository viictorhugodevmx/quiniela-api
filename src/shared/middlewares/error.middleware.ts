import type { NextFunction, Request, Response } from 'express';

import { AppError } from '../errors/app-error';

export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      message: error.message
    });
    return;
  }

  if (error instanceof Error) {
    res.status(500).json({
      message: 'Internal server error'
    });
    return;
  }

  res.status(500).json({
    message: 'Internal server error'
  });
}
