import { Router } from 'express'
import { overview, updateStallStatus, deleteReview } from '../controllers/adminController.js'
import Stall from '../models/Stall.js'
import Review from '../models/Review.js'
import { authenticate, authorize } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { body } from 'express-validator'

const router = Router()

router.get('/overview', authenticate, authorize('admin'), overview)
router.get('/stalls', authenticate, authorize('admin'), asyncHandler(async (req,res) => {
  const stalls = await Stall.find().populate('owner','name email').sort({ createdAt: -1 })
  res.json({ success: true, stalls })
}))
router.get('/reviews', authenticate, authorize('admin'), asyncHandler(async (req,res) => {
  const reviews = await Review.find().populate('user','name email').populate('stall','name').sort({ createdAt: -1 })
  res.json({ success: true, reviews })
}))
router.patch('/stalls/:id/status', authenticate, authorize('admin'), body('status').isIn(['approved','rejected','pending']), validate, updateStallStatus)
router.delete('/reviews/:reviewId', authenticate, authorize('admin'), deleteReview)

export default router
