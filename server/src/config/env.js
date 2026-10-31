import dotenv from 'dotenv'
dotenv.config()

export const env = {
  port: Number(process.env.PORT ?? 5000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  mongodbUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  clientUrl: process.env.CLIENT_URL ?? 'http://localhost:5173'
}

if (!env.mongodbUri) throw new Error('MONGODB_URI is required')
if (!env.jwtSecret) throw new Error('JWT_SECRET is required')
