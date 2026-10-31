import Category from '../models/Category.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ name: 1 })
  res.json({ success: true, categories })
})

export const createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create({ name: req.body.name })
  res.status(201).json({ success: true, category })
})

export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id)
  if (!category) throw new ApiError(404, 'Category not found')
  category.isActive = false
  await category.save()
  res.json({ success: true, message: 'Category removed' })
})
