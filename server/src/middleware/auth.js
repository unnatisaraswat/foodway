import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { verifyToken } from '../utils/token.js'
import User from '../models/User.js'

export const authenticate = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.foodway_token
  if (!token) throw new ApiError(401, 'Authentication required')

  let decoded
  try {
    decoded = verifyToken(token)
  } catch {
    throw new ApiError(401, 'Invalid or expired session')
  }

  const user = await User.findById(decoded.sub)
  if (!user) throw new ApiError(401, 'User no longer exists')

  req.user = user
  next()
})

export const authorize = (...roles) => (req, res, next) => {
  if (!req.user) return next(new ApiError(401, 'Authentication required'))
  if (!roles.includes(req.user.role)) return next(new ApiError(403, 'You do not have permission for this action'))
  next()
}
