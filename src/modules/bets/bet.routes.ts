import { Router } from 'express';

import { AppError } from '../../shared/errors/app-error';
import { authMiddleware } from '../../shared/middlewares/auth.middleware';
import type { AuthRequest } from '../../shared/types/auth.types';
import { asyncHandler } from '../../shared/utils/async-handler';
import { createBet, getMyBet, listPublicBets } from './bet.service';

export const betRoutes = Router();

betRoutes.get(
  '/',
  asyncHandler(async (_req, res) => {
    const bets = await listPublicBets();

    return res.status(200).json({
      bets
    });
  })
);

betRoutes.post(
  '/',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res) => {
    if (!req.user) {
      throw new AppError('Unauthorized', 401);
    }

    const bet = await createBet({
      userId: req.user.id,
      goalHalf: req.body.goalHalf,
      minute: req.body.minute,
      amount: req.body.amount
    });

    return res.status(201).json({
      message: 'Bet created successfully',
      bet
    });
  })
);

betRoutes.get(
  '/me',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res) => {
    if (!req.user) {
      throw new AppError('Unauthorized', 401);
    }

    const bet = await getMyBet(req.user.id);

    return res.status(200).json({
      bet
    });
  })
);
