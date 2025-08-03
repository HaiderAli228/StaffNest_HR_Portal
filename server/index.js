import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import authRoutes from './routes/auth.js'
import connectToDatabase from '/db/db.js';
connectToDatabase()



const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.listen(process.env.PORT,()=>{
  console.log(`server is running on port ${process.env.PORT}`)
})
