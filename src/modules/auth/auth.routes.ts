import { Router } from 'express';

import { registerUser } from './auth.service';

export const authRoutes = Router();

authRoutes.post('/register', async (req, res) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      message: 'User registered successfully',
      user
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'UNKNOWN_ERROR';

    if (message === 'NAME_EMAIL_PASSWORD_REQUIRED') {
      return res.status(400).json({
        message: 'Name, email and password are required'
      });
    }

    if (message === 'PASSWORD_TOO_SHORT') {
      return res.status(400).json({
        message: 'Password must have at least 6 characters'
      });
    }

    if (message === 'EMAIL_ALREADY_REGISTERED') {
      return res.status(409).json({
        message: 'Email is already registered'
      });
    }

    return res.status(500).json({
      message: 'Internal server error'
    });
  }
});
