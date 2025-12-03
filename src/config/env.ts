import { z } from 'zod'

const envSchema = z.object({
  PORT: z.coerce.number().default(3333),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  FREECRYPTOAPI_KEY: z.string(),
  MONGODB_URI: z.string(),
  JWT_SECRET: z.string(),
})

export const env = envSchema.parse(process.env)