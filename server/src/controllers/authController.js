import User from '../models/User.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { signToken } from '../utils/token.js'

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000
}

function sendSession(res, user, status = 200) {
  const token = signToken(user._id)
  res.cookie('foodway_token', token, cookieOptions)
  res.status(status).json({
    success: true,
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  })
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role = 'user' } = req.body
  const existing = await User.findOne({ email })
  if (existing) throw new ApiError(409, 'An account with this email already exists')

  const user = await User.create({ name, email, password, role })
  sendSession(res, user, 201)
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email }).select('+password')
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password')
  }
  sendSession(res, user)
})

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie('foodway_token', cookieOptions)
  res.json({ success: true, message: 'Logged out' })
})

export const me = asyncHandler(async (req, res) => {
  res.json({ success: true, user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } })
})
