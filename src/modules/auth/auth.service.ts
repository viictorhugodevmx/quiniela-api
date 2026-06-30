import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { env } from '../../config/env';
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
    throw new Error('NAME_EMAIL_PASSWORD_REQUIRED');
  }

  if (password.length < 6) {
    throw new Error('PASSWORD_TOO_SHORT');
  }

  const existingUser = await UserModel.findOne({ email });

  if (existingUser) {
    throw new Error('EMAIL_ALREADY_REGISTERED');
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
    throw new Error('EMAIL_PASSWORD_REQUIRED');
  }

  const user = await UserModel.findOne({ email });

  if (!user) {
    throw new Error('INVALID_CREDENTIALS');
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new Error('INVALID_CREDENTIALS');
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
    throw new Error('USER_NOT_FOUND');
  }

  return sanitizeUser(user);
}
