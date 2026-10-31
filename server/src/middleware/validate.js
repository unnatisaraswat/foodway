import { validationResult } from 'express-validator'
import { ApiError } from '../utils/ApiError.js'

export function validate(req, res, next) {
  const result = validationResult(req)
  if (!result.isEmpty()) {
    const errors = result.array().map(item => ({ field: item.path, message: item.msg }))
    return next(new ApiError(422, 'Validation failed', errors))
  }
  next()
}
