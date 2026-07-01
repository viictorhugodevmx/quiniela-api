import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { env } from '../../config/env';
import { AppError } from '../../shared/errors/app-error';
import { UserModel } from '../users/user.model';

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

interface SafeUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthResult {
  token: string;
  user: SafeUser;
}

function sanitizeUser(user: {
  _id: unknown;
  name: string;
  email: string;
  role: string;
}): SafeUser {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role
  };
}

function signToken(user: SafeUser): string {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role
  };

  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn']
  });
}

export async function registerUser(input: RegisterInput): Promise<SafeUser> {
  const name = input.name?.trim();
  const email = input.email?.trim().toLowerCase();
  const password = input.password;

  if (!name || !email || !password) {
    throw new AppError('Name, email and password are required', 400);
  }

  if (password.length < 6) {
    throw new AppError('Password must have at least 6 characters', 400);
  }

  const existingUser = await UserModel.findOne({ email });

  if (existingUser) {
    throw new AppError('Email is already registered', 409);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await UserModel.create({
    name,
    email,
    passwordHash
  });

  return sanitizeUser(user);
}

export async function loginUser(input: LoginInput): Promise<AuthResult> {
  const email = input.email?.trim().toLowerCase();
  const password = input.password;

  if (!email || !password) {
    throw new AppError('Email and password are required', 400);
  }

  const user = await UserModel.findOne({ email });

  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new AppError('Invalid credentials', 401);
  }

  const safeUser = sanitizeUser(user);
  const token = signToken(safeUser);

  return {
    token,
    user: safeUser
  };
}

export async function getUserById(userId: string): Promise<SafeUser> {
  const user = await UserModel.findById(userId);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  return sanitizeUser(user);
}
