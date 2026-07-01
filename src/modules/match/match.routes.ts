import { Router } from 'express';

import { getMatchConfig } from './match.service';

export const matchRoutes = Router();

matchRoutes.get('/', (_req, res) => {
  const match = getMatchConfig();

  return res.status(200).json({
    match
  });
});
