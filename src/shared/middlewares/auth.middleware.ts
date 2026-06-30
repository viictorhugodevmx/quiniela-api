import type { NextFunction, Response } from 'express';
import jwt from 'jsonwebtoken';

import { env } from '../../config/env';
import type { AuthRequest, JwtPayload } from '../types/auth.types';

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      message: 'Authorization token is required'
    });
    return;
  }

  const token = authHeader.replace('Bearer ', '');

  try {
    const payload = jwt.verify(token, env.jwtSecret) as JwtPayload;

    req.user = {
      id: payload.id,
      email: payload.email,
      role: payload.role
    };

    next();
  } catch {
    res.status(401).json({
      message: 'Invalid or expired token'
    });
  }
}
