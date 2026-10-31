import Review from '../models/Review.js'
import Stall from '../models/Stall.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'

export const getReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ stall: req.params.id })
    .populate('user', 'name')
    .sort({ createdAt: -1 })
  res.json({ success: true, reviews })
})

export const createReview = asyncHandler(async (req, res) => {
  const stall = await Stall.findOne({ _id: req.params.id, status: 'approved' })
  if (!stall) throw new ApiError(404, 'Approved stall not found')

  const existing = await Review.findOne({ stall: stall._id, user: req.user._id })
  if (existing) throw new ApiError(409, 'You have already reviewed this stall')

  const review = await Review.create({
    stall: stall._id,
    user: req.user._id,
    rating: req.body.rating,
    comment: req.body.comment
  })

  const stats = await Review.aggregate([
    { $match: { stall: stall._id } },
    { $group: { _id: '$stall', rating: { $avg: '$rating' }, reviewCount: { $sum: 1 } } }
  ])

  if (stats[0]) {
    stall.rating = Math.round(stats[0].rating * 10) / 10
    stall.reviewCount = stats[0].reviewCount
    await stall.save()
  }

  await review.populate('user', 'name')
  res.status(201).json({ success: true, review })
})
