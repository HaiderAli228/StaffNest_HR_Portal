import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import connectToDatabase from './db/db.js';

// Load environment variables
dotenv.config()

connectToDatabase()

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`)
})
