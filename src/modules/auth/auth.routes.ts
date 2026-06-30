import { Router } from 'express';

import { authMiddleware } from '../../shared/middlewares/auth.middleware';
import type { AuthRequest } from '../../shared/types/auth.types';
import { getUserById, loginUser, registerUser } from './auth.service';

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

authRoutes.post('/login', async (req, res) => {
  try {
    const result = await loginUser(req.body);

    res.status(200).json({
      message: 'Login successful',
      token: result.token,
      user: result.user
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'UNKNOWN_ERROR';

    if (message === 'EMAIL_PASSWORD_REQUIRED') {
      return res.status(400).json({
        message: 'Email and password are required'
      });
    }

    if (message === 'INVALID_CREDENTIALS') {
      return res.status(401).json({
        message: 'Invalid credentials'
      });
    }

    return res.status(500).json({
      message: 'Internal server error'
    });
  }
});

authRoutes.get('/me', authMiddleware, async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: 'Unauthorized'
      });
    }

    const user = await getUserById(req.user.id);

    return res.status(200).json({
      user
    });
  } catch {
    return res.status(404).json({
      message: 'User not found'
    });
  }
});
