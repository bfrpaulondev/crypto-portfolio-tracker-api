import Fastify from 'fastify'
import swagger from '@fastify/swagger'
import swaggerUi from '@fastify/swagger-ui'
import { createServer } from 'http'
import { Server } from 'socket.io'
import { env } from '../../config/env.js'
import { connectDB } from '../db/mongoose/connection.js'

const app = Fastify({
  logger: true,
})

const httpServer = createServer(app.server)

// ===== SOCKET.IO =====
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
})

io.on('connection', (socket) => {
  console.log('Cliente conectado! ID:', socket.id)

  // Mensagem de boas-vindas
  socket.emit('welcome', {
    message: 'Bem-vindo ao Crypto Portfolio Tracker!',
    timestamp: new Date().toISOString(),
  })

  // Exemplo de evento personalizado
  socket.on('ping', () => {
    socket.emit('pong', { beat: Date.now() })
  })

  socket.on('disconnect', (reason) => {
    console.log('Cliente desconectado:', socket.id, reason)
  })
})

// Exporta o io para usar em outros lugares depois
export { io }

// ===== SWAGGER =====
app.register(swagger, {
  openapi: {
    info: {
      title: 'Crypto Portfolio Tracker API',
      description: 'API com Clean Architecture + Real-time via Socket.IO',
      version: '1.0.0',
    },
    servers: [{ url: `http://localhost:${env.PORT}` }],
  },
})

app.register(swaggerUi, { routePrefix: '/docs' })

app.get('/health', async () => {
  return { 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    realtime: 'Socket.IO ativo!',
    connectedClients: io.engine.clientsCount
  }
})

const start = async () => {
  try {
    await new Promise<void>((resolve) => {
      httpServer.listen({ port: env.PORT, host: '0.0.0.0' }, () => {
        console.log(`Server rodando → http://localhost:${env.PORT}`)
        console.log(`Swagger UI  → http://localhost:${env.PORT}/docs`)
        console.log(`Socket.IO ativo na mesma porta!`)
        resolve()
      })
    })
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

await connectDB()

start()