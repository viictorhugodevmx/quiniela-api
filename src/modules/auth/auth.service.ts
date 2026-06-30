import bcrypt from 'bcrypt';

import { UserModel } from '../users/user.model';

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

interface SafeUser {
  id: string;
  name: string;
  email: string;
  role: string;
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
