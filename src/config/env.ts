import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  port: number;
  nodeEnv: string;
  mongodbUri: string;
  jwtSecret: string;
  jwtExpiresIn: string;
}

export const env: EnvConfig = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/quiniela_mexico',
  jwtSecret: process.env.JWT_SECRET || 'dev_super_secret_quiniela',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d'
};
