import { Router } from 'express'
import { getReviews, createReview } from '../controllers/reviewController.js'
import { authenticate } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { reviewValidator } from '../validators/stallValidators.js'

const router = Router({ mergeParams: true })

router.get('/:id/reviews', getReviews)
router.post('/:id/reviews', authenticate, reviewValidator, validate, createReview)

export default router
