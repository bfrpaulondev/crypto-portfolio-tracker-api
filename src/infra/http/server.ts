import Fastify from 'fastify'
import swagger from '@fastify/swagger'
import swaggerUi from '@fastify/swagger-ui'
import { env } from '../../config/env'

const app = Fastify({
  logger: true,
})

app.register(swagger, {
  openapi: {
    info: {
      title: 'Crypto Portfolio Tracker API',
      description: 'API com Clean Architecture + Real-time + FreeCryptoAPI',
      version: '1.0.0',
    },
    servers: [{ url: `http://localhost:${env.PORT}` }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
})

app.register(swaggerUi, {
  routePrefix: '/docs',
})

app.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() }
})

const start = async () => {
  try {
    await app.listen({ port: env.PORT, host: '0.0.0.0' })
    console.log(`Server rodando em http://localhost:${env.PORT}`)
    console.log(`Swagger → http://localhost:${env.PORT}/docs`)
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()