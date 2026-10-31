import User from '../models/User.js'
import Stall from '../models/Stall.js'
import Review from '../models/Review.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'

export const overview = asyncHandler(async (req, res) => {
  const [users, stalls, pendingStalls, reviews] = await Promise.all([
    User.countDocuments(),
    Stall.countDocuments(),
    Stall.countDocuments({ status: 'pending' }),
    Review.countDocuments()
  ])
  res.json({ success: true, stats: { users, stalls, pendingStalls, reviews } })
})

export const updateStallStatus = asyncHandler(async (req, res) => {
  const { status } = req.body
  if (!['approved', 'rejected', 'pending'].includes(status)) {
    throw new ApiError(422, 'Invalid stall status')
  }
  const stall = await Stall.findByIdAndUpdate(req.params.id, { status }, { new: true })
  if (!stall) throw new ApiError(404, 'Stall not found')
  res.json({ success: true, stall })
})

export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.reviewId)
  if (!review) throw new ApiError(404, 'Review not found')
  await review.deleteOne()
  res.json({ success: true, message: 'Review removed' })
})
