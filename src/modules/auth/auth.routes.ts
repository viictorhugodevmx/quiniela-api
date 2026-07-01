import { Router } from 'express';

import { AppError } from '../../shared/errors/app-error';
import { authMiddleware } from '../../shared/middlewares/auth.middleware';
import type { AuthRequest } from '../../shared/types/auth.types';
import { asyncHandler } from '../../shared/utils/async-handler';
import { getUserById, loginUser, registerUser } from './auth.service';

export const authRoutes = Router();

authRoutes.post(
  '/register',
  asyncHandler(async (req, res) => {
    const user = await registerUser(req.body);

    return res.status(201).json({
      message: 'User registered successfully',
      user
    });
  })
);

authRoutes.post(
  '/login',
  asyncHandler(async (req, res) => {
    const result = await loginUser(req.body);

    return res.status(200).json({
      message: 'Login successful',
      token: result.token,
      user: result.user
    });
  })
);

authRoutes.get(
  '/me',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res) => {
    if (!req.user) {
      throw new AppError('Unauthorized', 401);
    }

    const user = await getUserById(req.user.id);

    return res.status(200).json({
      user
    });
  })
);
