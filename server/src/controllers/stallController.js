import Stall from '../models/Stall.js'
import MenuItem from '../models/MenuItem.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'

export const getStalls = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page ?? 1))
  const limit = Math.min(24, Number(req.query.limit ?? 12))
  const filter = { status: 'approved' }

  if (req.query.q) {
    filter.$or = [
      { name: new RegExp(req.query.q, 'i') },
      { signatureDish: new RegExp(req.query.q, 'i') },
      { area: new RegExp(req.query.q, 'i') },
      { category: new RegExp(req.query.q, 'i') }
    ]
  }
  if (req.query.category && req.query.category !== 'All') filter.category = req.query.category
  if (req.query.priceRange && req.query.priceRange !== 'all') filter.priceRange = req.query.priceRange
  if (req.query.minRating) filter.rating = { $gte: Number(req.query.minRating) }

  const sort = {
    rating: { rating: -1 },
    price: { minPrice: 1 },
    distance: undefined,
    popularity: { reviewCount: -1 }
  }[req.query.sort] ?? { reviewCount: -1 }

  let query = Stall.find(filter).sort(sort).skip((page - 1) * limit).limit(limit)

  if (req.query.longitude && req.query.latitude) {
    const longitude = Number(req.query.longitude)
    const latitude = Number(req.query.latitude)
    query = Stall.aggregate([
      {
        $geoNear: {
          near: { type: 'Point', coordinates: [longitude, latitude] },
          distanceField: 'distanceKm',
          maxDistance: Number(req.query.maxDistance ?? 25000),
          query: filter,
          spherical: true
        }
      },
      { $addFields: { distanceKm: { $divide: ['$distanceKm', 1000] } } },
      { $sort: sort ?? { distanceKm: 1 } },
      { $skip: (page - 1) * limit },
      { $limit: limit }
    ])
  }

  const [stalls, total] = await Promise.all([
    query,
    Stall.countDocuments(filter)
  ])

  res.json({ success: true, stalls, page, limit, total, hasMore: page * limit < total })
})

export const getStall = asyncHandler(async (req, res) => {
  const stall = await Stall.findById(req.params.id)
  if (!stall) throw new ApiError(404, 'Stall not found')
  const menu = await MenuItem.find({ stall: stall._id }).sort({ category: 1, name: 1 })
  res.json({ success: true, stall, menu })
})

export const createStall = asyncHandler(async (req, res) => {
  const stall = await Stall.create({ ...req.body, owner: req.user._id })
  res.status(201).json({ success: true, stall })
})

export const updateStall = asyncHandler(async (req, res) => {
  const stall = await Stall.findById(req.params.id)
  if (!stall) throw new ApiError(404, 'Stall not found')

  const isOwner = stall.owner.toString() === req.user._id.toString()
  const isAdmin = req.user.role === 'admin'
  if (!isOwner && !isAdmin) throw new ApiError(403, 'You can only edit stalls you own')

  Object.assign(stall, req.body)
  await stall.save()
  res.json({ success: true, stall })
})

export const deleteStall = asyncHandler(async (req, res) => {
  const stall = await Stall.findById(req.params.id)
  if (!stall) throw new ApiError(404, 'Stall not found')

  const isOwner = stall.owner.toString() === req.user._id.toString()
  const isAdmin = req.user.role === 'admin'
  if (!isOwner && !isAdmin) throw new ApiError(403, 'You can only delete stalls you own')

  await MenuItem.deleteMany({ stall: stall._id })
  await stall.deleteOne()
  res.json({ success: true, message: 'Stall deleted' })
})
