import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';

import { authRoutes } from './modules/auth/auth.routes';
import { betRoutes } from './modules/bets/bet.routes';
import { matchRoutes } from './modules/match/match.routes';
import { healthRoutes } from './routes/health.routes';
import { errorMiddleware } from './shared/middlewares/error.middleware';

export const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/bets', betRoutes);
app.use('/api/match', matchRoutes);

app.use(errorMiddleware);
