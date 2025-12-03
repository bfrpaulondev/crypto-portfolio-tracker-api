import mongoose from 'mongoose'
import { env } from '../../../config/env.js'

export const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGODB_URI)
    console.log('MongoDB Atlas conectado com sucesso!')
  } catch (error) {
    console.error('Erro ao conectar no MongoDB:', error)
    process.exit(1)
  }
}