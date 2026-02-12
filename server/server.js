/**
 * Lead Management System Backend
 *
 * How to run:
 * 1. Ensure MongoDB is running locally or update MONGO_URI in .env
 * 2. Install dependencies: npm install
 * 3. Start server (production): npm run server
 * 4. Start server (development with nodemon): npm run server:dev
 *
 * API Endpoints:
 * - POST /api/leads (Create lead)
 * - GET /api/leads (Get all leads, ?status=New)
 * - GET /api/leads/stats (Get lead statistics)
 * - PUT /api/leads/:id (Update lead status)
 * - DELETE /api/leads/:id (Delete lead)
 */

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import leadRoutes from './routes/leadRoutes.js';

// Load env vars
dotenv.config();

// Connect to database
// connectDB().catch(err => {
//   console.error('Failed to connect to DB initially:', err.message);
// });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/leads', leadRoutes);

// Error Handling Middleware
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

app.use((err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Mongoose bad ObjectId
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found';
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    statusCode = 400;
    message = 'Duplicate field value entered';
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.error(`Unhandled Rejection: ${err.message}`);
});

process.on('uncaughtException', (err) => {
  console.error(`Uncaught Exception: ${err.message}`);
});
