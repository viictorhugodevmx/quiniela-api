import { Router } from 'express';

import { authMiddleware } from '../../shared/middlewares/auth.middleware';
import type { AuthRequest } from '../../shared/types/auth.types';
import { createBet, getMyBet, listPublicBets } from './bet.service';

export const betRoutes = Router();

betRoutes.get('/', async (_req, res) => {
  try {
    const bets = await listPublicBets();

    return res.status(200).json({
      bets
    });
  } catch {
    return res.status(500).json({
      message: 'Internal server error'
    });
  }
});

betRoutes.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: 'Unauthorized'
      });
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
  } catch (error) {
    const message = error instanceof Error ? error.message : 'UNKNOWN_ERROR';

    if (message === 'INVALID_GOAL_HALF') {
      return res.status(400).json({
        message: 'goalHalf must be FIRST_HALF or SECOND_HALF'
      });
    }

    if (message === 'INVALID_MINUTE') {
      return res.status(400).json({
        message: 'minute must be an integer'
      });
    }

    if (message === 'INVALID_FIRST_HALF_MINUTE') {
      return res.status(400).json({
        message: 'For FIRST_HALF, minute must be between 1 and 45'
      });
    }

    if (message === 'INVALID_SECOND_HALF_MINUTE') {
      return res.status(400).json({
        message: 'For SECOND_HALF, minute must be between 46 and 90'
      });
    }

    if (message === 'INVALID_AMOUNT') {
      return res.status(400).json({
        message: 'amount must be 50 or 100'
      });
    }

    if (message === 'USER_ALREADY_HAS_BET') {
      return res.status(409).json({
        message: 'User already has a bet'
      });
    }

    return res.status(500).json({
      message: 'Internal server error'
    });
  }
});

betRoutes.get('/me', authMiddleware, async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: 'Unauthorized'
      });
    }

    const bet = await getMyBet(req.user.id);

    return res.status(200).json({
      bet
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'UNKNOWN_ERROR';

    if (message === 'BET_NOT_FOUND') {
      return res.status(404).json({
        message: 'Bet not found'
      });
    }

    return res.status(500).json({
      message: 'Internal server error'
    });
  }
});
