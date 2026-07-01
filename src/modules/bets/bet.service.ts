import { Types } from 'mongoose';

import { AppError } from '../../shared/errors/app-error';
import { BetModel, type BetAmount, type GoalHalf } from './bet.model';

interface CreateBetInput {
  userId: string;
  goalHalf: unknown;
  minute: unknown;
  amount: unknown;
}

interface SafeBet {
  id: string;
  userId: string;
  matchName: string;
  goalHalf: GoalHalf;
  minute: number;
  amount: BetAmount;
}

interface PublicBet {
  id: string;
  matchName: string;
  goalHalf: GoalHalf;
  minute: number;
  amount: BetAmount;
  participant: {
    id: string;
    name: string;
    email: string;
  };
}

function sanitizeBet(bet: {
  _id: unknown;
  userId: unknown;
  matchName: string;
  goalHalf: GoalHalf;
  minute: number;
  amount: BetAmount;
}): SafeBet {
  return {
    id: String(bet._id),
    userId: String(bet.userId),
    matchName: bet.matchName,
    goalHalf: bet.goalHalf,
    minute: bet.minute,
    amount: bet.amount
  };
}

function isGoalHalf(value: unknown): value is GoalHalf {
  return value === 'FIRST_HALF' || value === 'SECOND_HALF';
}

function isBetAmount(value: unknown): value is BetAmount {
  return value === 50 || value === 100;
}

export async function createBet(input: CreateBetInput): Promise<SafeBet> {
  if (!Types.ObjectId.isValid(input.userId)) {
    throw new AppError('Invalid user id', 400);
  }

  if (!isGoalHalf(input.goalHalf)) {
    throw new AppError('goalHalf must be FIRST_HALF or SECOND_HALF', 400);
  }

  const minute = Number(input.minute);
  const amount = Number(input.amount);

  if (!Number.isInteger(minute)) {
    throw new AppError('minute must be an integer', 400);
  }

  if (input.goalHalf === 'FIRST_HALF' && (minute < 1 || minute > 45)) {
    throw new AppError('For FIRST_HALF, minute must be between 1 and 45', 400);
  }

  if (input.goalHalf === 'SECOND_HALF' && (minute < 46 || minute > 90)) {
    throw new AppError('For SECOND_HALF, minute must be between 46 and 90', 400);
  }

  if (!isBetAmount(amount)) {
    throw new AppError('amount must be 50 or 100', 400);
  }

  const existingBet = await BetModel.findOne({
    userId: input.userId
  });

  if (existingBet) {
    throw new AppError('User already has a bet', 409);
  }

  const bet = await BetModel.create({
    userId: input.userId,
    matchName: 'México vs Ecuador',
    goalHalf: input.goalHalf,
    minute,
    amount
  });

  return sanitizeBet(bet);
}

export async function getMyBet(userId: string): Promise<SafeBet> {
  if (!Types.ObjectId.isValid(userId)) {
    throw new AppError('Invalid user id', 400);
  }

  const bet = await BetModel.findOne({
    userId
  });

  if (!bet) {
    throw new AppError('Bet not found', 404);
  }

  return sanitizeBet(bet);
}

export async function listPublicBets(): Promise<PublicBet[]> {
  const bets = await BetModel.find()
    .populate('userId', 'name email')
    .sort({ createdAt: -1 });

  return bets.map((bet) => {
    const user = bet.userId as unknown as {
      _id: unknown;
      name: string;
      email: string;
    };

    return {
      id: String(bet._id),
      matchName: bet.matchName,
      goalHalf: bet.goalHalf,
      minute: bet.minute,
      amount: bet.amount,
      participant: {
        id: String(user._id),
        name: user.name,
        email: user.email
      }
    };
  });
}
