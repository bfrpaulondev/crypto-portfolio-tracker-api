import { z } from 'zod'

const envSchema = z.object({
  PORT: z.coerce.number().default(3333),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  FREECRYPTOAPI_KEY: z.string().default('sx6v11ujpcxb2choyd8p'), 
  MONGODB_URI: z
    .string()
    .default('mongodb://127.0.0.1:27017/crypto-portfolio-dev'), 
  JWT_SECRET: z.string().default('dev-secret-super-seguro-123456789'),
})

export const env = envSchema.parse(process.env)