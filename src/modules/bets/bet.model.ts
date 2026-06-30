import { Schema, model, type Document, type Types } from 'mongoose';

export type GoalHalf = 'FIRST_HALF' | 'SECOND_HALF';
export type BetAmount = 50 | 100;

export interface BetDocument extends Document {
  userId: Types.ObjectId;
  matchName: string;
  goalHalf: GoalHalf;
  minute: number;
  amount: BetAmount;
  createdAt: Date;
  updatedAt: Date;
}

const betSchema = new Schema<BetDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    matchName: {
      type: String,
      required: true,
      default: 'México vs Rival'
    },
    goalHalf: {
      type: String,
      enum: ['FIRST_HALF', 'SECOND_HALF'],
      required: true
    },
    minute: {
      type: Number,
      required: true,
      min: 1,
      max: 90
    },
    amount: {
      type: Number,
      enum: [50, 100],
      required: true
    }
  },
  {
    timestamps: true
  }
);

export const BetModel = model<BetDocument>('Bet', betSchema);
