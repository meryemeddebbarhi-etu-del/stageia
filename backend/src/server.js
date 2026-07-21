import dotenv from 'dotenv'
import app from './app.js'

// Load environment variables
dotenv.config()

const PORT = process.env.PORT || 4000
const ENV = process.env.NODE_ENV || 'development'

const server = app.listen(PORT, () => {
  console.log(`[StageIA Backend] Server started on port ${PORT} in ${ENV} mode`)
  console.log(`[StageIA Docs] Documentation available at http://localhost:${PORT}/api/docs`)
})

// Graceful Shutdown
const handleShutdown = (signal) => {
  console.log(`Received ${signal}. Shutting down gracefully...`)
  server.close(() => {
    console.log('HTTP server closed.')
    process.exit(0)
  })
}

process.on('SIGTERM', () => handleShutdown('SIGTERM'))
process.on('SIGINT', () => handleShutdown('SIGINT'))
