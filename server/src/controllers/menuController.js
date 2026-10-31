import MenuItem from '../models/MenuItem.js'
import Stall from '../models/Stall.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'

async function assertOwnership(req) {
  const stall = await Stall.findById(req.params.id)
  if (!stall) throw new ApiError(404, 'Stall not found')
  const isOwner = stall.owner.toString() === req.user._id.toString()
  const isAdmin = req.user.role === 'admin'
  if (!isOwner && !isAdmin) throw new ApiError(403, 'You can only manage this stall’s menu')
  return stall
}

export const getMenu = asyncHandler(async (req, res) => {
  const menu = await MenuItem.find({ stall: req.params.id }).sort({ category: 1, name: 1 })
  res.json({ success: true, menu })
})

export const createMenuItem = asyncHandler(async (req, res) => {
  await assertOwnership(req)
  const item = await MenuItem.create({ ...req.body, stall: req.params.id })
  res.status(201).json({ success: true, item })
})

export const updateMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findById(req.params.itemId)
  if (!item) throw new ApiError(404, 'Menu item not found')
  await assertOwnership({ ...req, params: { id: item.stall.toString() } })
  Object.assign(item, req.body)
  await item.save()
  res.json({ success: true, item })
})

export const deleteMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findById(req.params.itemId)
  if (!item) throw new ApiError(404, 'Menu item not found')
  await assertOwnership({ ...req, params: { id: item.stall.toString() } })
  await item.deleteOne()
  res.json({ success: true, message: 'Menu item deleted' })
})
