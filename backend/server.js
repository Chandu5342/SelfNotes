import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import 'express-async-errors'
import { MongoMemoryServer } from 'mongodb-memory-server'
import authRoutes from './routes/auth.routes.js'
import toolkitRoutes from './routes/toolkit.routes.js'
import categoryRoutes from './routes/categories.routes.js'
import applicationRoutes from './routes/applications.routes.js'
import uploadRoutes from './routes/uploads.routes.js'
import profileRoutes from './routes/profile.routes.js'
import searchRoutes from './routes/search.routes.js'
import { authMiddleware } from './middleware/auth.middleware.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/auth', authRoutes)
app.use('/toolkit', authMiddleware, toolkitRoutes)
app.use('/categories', authMiddleware, categoryRoutes)
app.use('/applications', authMiddleware, applicationRoutes)
app.use('/uploads', authMiddleware, uploadRoutes)
app.use('/profile', authMiddleware, profileRoutes)
app.use('/search', authMiddleware, searchRoutes)

app.use((err, req, res, next) => {
  const status = err.status || 500
  res.status(status).json({ success: false, message: err.message || 'Server Error' })
})

const start = async () => {
  try {
    const uri = process.env.MONGO_URI
    if (uri) {
      try {
        await mongoose.connect(uri)
        console.log('Connected to MongoDB (configured URI)')
      } catch (err) {
        console.warn('Configured MONGO_URI failed, falling back to in-memory MongoDB', err.message)
        const mongod = await MongoMemoryServer.create()
        const memUri = mongod.getUri()
        await mongoose.connect(memUri)
        console.log('Connected to in-memory MongoDB')
      }
    } else {
      // Start in-memory server for development when no MONGO_URI provided
      const mongod = await MongoMemoryServer.create()
      const memUri = mongod.getUri()
      await mongoose.connect(memUri)
      console.log('Connected to in-memory MongoDB')
    }

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  } catch (error) {
    console.error('Failed to start MongoDB connection:', error)
    process.exit(1)
  }
}

start()
