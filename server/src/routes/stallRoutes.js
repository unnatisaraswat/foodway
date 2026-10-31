import { Router } from 'express'
import { getStalls, getStall, createStall, updateStall, deleteStall } from '../controllers/stallController.js'
import { authenticate, authorize } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { stallValidator } from '../validators/stallValidators.js'

const router = Router()

router.get('/', getStalls)
router.get('/:id', getStall)
router.post('/', authenticate, authorize('vendor', 'admin'), stallValidator, validate, createStall)
router.patch('/:id', authenticate, authorize('vendor', 'admin'), updateStall)
router.delete('/:id', authenticate, authorize('vendor', 'admin'), deleteStall)

export default router
