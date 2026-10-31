import Favorite from '../models/Favorite.js'
import Stall from '../models/Stall.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'

export const getFavorites = asyncHandler(async (req, res) => {
  const favorites = await Favorite.find({ user: req.user._id }).populate('stall')
  res.json({
    success: true,
    stallIds: favorites.map(item => item.stall._id),
    stalls: favorites.map(item => item.stall)
  })
})

export const addFavorite = asyncHandler(async (req, res) => {
  const stall = await Stall.findById(req.params.stallId)
  if (!stall) throw new ApiError(404, 'Stall not found')

  await Favorite.updateOne(
    { user: req.user._id, stall: stall._id },
    { $setOnInsert: { user: req.user._id, stall: stall._id } },
    { upsert: true }
  )
  res.status(201).json({ success: true, message: 'Stall saved' })
})

export const removeFavorite = asyncHandler(async (req, res) => {
  const result = await Favorite.deleteOne({ user: req.user._id, stall: req.params.stallId })
  if (!result.deletedCount) throw new ApiError(404, 'Favorite not found')
  res.json({ success: true, message: 'Stall removed from favorites' })
})
