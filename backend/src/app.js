import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import swaggerUi from 'swagger-ui-express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import apiRouter from './routes/index.js'

// Setup ESM __dirname equivalent
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

// Security Middlewares
app.use(helmet())

const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL 
    : ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}
app.use(cors(corsOptions))

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Trop de requêtes effectuées depuis cette adresse IP. Veuillez réessayer dans 15 minutes.',
  },
})
app.use('/api/', limiter)

// Body Parsing
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'))
} else {
  app.use(morgan('combined'))
}

// Swagger API Documentation Setup
try {
  const swaggerPath = path.join(__dirname, 'docs', 'swagger.json')
  const swaggerDocument = JSON.parse(fs.readFileSync(swaggerPath, 'utf8'))
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))
} catch (error) {
  console.error('Failed to load Swagger document:', error.message)
}

// API Routes
app.use('/api/v1', apiRouter)

// 404 Route Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Ressource introuvable : ${req.method} ${req.originalUrl}`,
  })
})

// Centralized Error Handler Middleware (SOLID: Single Responsibility)
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err)
  
  const statusCode = err.statusCode || 500
  const message = err.message || 'Une erreur interne est survenue.'
  
  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
})

export default app
