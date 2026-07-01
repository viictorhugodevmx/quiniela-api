import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

import { env } from '../config/env';
import { BetModel } from '../modules/bets/bet.model';
import { UserModel } from '../modules/users/user.model';

interface DemoUser {
  name: string;
  email: string;
  password: string;
}

interface DemoBet {
  email: string;
  goalHalf: 'FIRST_HALF' | 'SECOND_HALF';
  minute: number;
  amount: 50 | 100;
}

const demoUsers: DemoUser[] = [
  {
    name: 'Victor Hugo',
    email: 'victor@app0.com',
    password: '123456'
  },
  {
    name: 'Maricela Gonzalez',
    email: 'maricela@app0.com',
    password: '123456'
  },
  {
    name: 'Ojo del Trap',
    email: 'ojo@app0.com',
    password: '123456'
  },
  {
    name: 'Moncho Mundialista',
    email: 'moncho@app0.com',
    password: '123456'
  }
];

const demoBets: DemoBet[] = [
  {
    email: 'victor@app0.com',
    goalHalf: 'FIRST_HALF',
    minute: 23,
    amount: 50
  },
  {
    email: 'maricela@app0.com',
    goalHalf: 'FIRST_HALF',
    minute: 37,
    amount: 100
  },
  {
    email: 'ojo@app0.com',
    goalHalf: 'SECOND_HALF',
    minute: 61,
    amount: 50
  },
  {
    email: 'moncho@app0.com',
    goalHalf: 'SECOND_HALF',
    minute: 78,
    amount: 100
  }
];

async function seed(): Promise<void> {
  try {
    await mongoose.connect(env.mongodbUri);

    console.log('MongoDB connected for seed');

    await BetModel.deleteMany({});
    await UserModel.deleteMany({
      email: {
        $in: demoUsers.map((user) => user.email)
      }
    });

    const createdUsers = [];

    for (const demoUser of demoUsers) {
      const passwordHash = await bcrypt.hash(demoUser.password, 10);

      const user = await UserModel.create({
        name: demoUser.name,
        email: demoUser.email,
        passwordHash
      });

      createdUsers.push(user);
    }

    for (const demoBet of demoBets) {
      const user = createdUsers.find((item) => item.email === demoBet.email);

      if (!user) {
        throw new Error(`User not found for email ${demoBet.email}`);
      }

      await BetModel.create({
        userId: user._id,
        matchName: 'México vs Ecuador',
        goalHalf: demoBet.goalHalf,
        minute: demoBet.minute,
        amount: demoBet.amount
      });
    }

    console.log('Seed completed successfully');
  } catch (error) {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  }
}

seed();
