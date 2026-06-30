import { Router } from 'express';

import { getDatabaseStatus } from '../config/database';

export const healthRoutes = Router();

healthRoutes.get('/', (_req, res) => {
  res.status(200).json({
    ok: true,
    app: 'quiniela-api',
    message: 'API is healthy',
    database: getDatabaseStatus()
  });
});
