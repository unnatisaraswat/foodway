import mongoose from 'mongoose'
import { ApiError } from '../utils/ApiError.js'

export function notFound(req, res) {
  res.status(404).json({ success: false, message: 'Route not found' })
}

export function errorHandler(error, req, res, next) {
  let statusCode = error.statusCode ?? 500
  let message = error.message ?? 'Internal server error'
  let errors = error.errors ?? []

  if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 422
    message = 'Validation failed'
    errors = Object.values(error.errors).map(item => ({ field: item.path, message: item.message }))
  }

  if (error.code === 11000) {
    statusCode = 409
    message = 'A record with these details already exists'
  }

  if (statusCode === 500) console.error(error)

  res.status(statusCode).json({ success: false, message, errors })
}
