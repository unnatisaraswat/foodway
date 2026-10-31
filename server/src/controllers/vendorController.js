import Stall from '../models/Stall.js'
import Review from '../models/Review.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const getMyStalls = asyncHandler(async (req, res) => {
  const stalls = await Stall.find({ owner: req.user._id }).sort({ createdAt: -1 })
  const ids = stalls.map(s => s._id)
  const reviews = await Review.countDocuments({ stall: { $in: ids } })
  res.json({ success: true, stalls, stats: { stallCount: stalls.length, reviewCount: reviews } })
})
