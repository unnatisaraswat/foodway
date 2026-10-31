import { Router } from 'express'
import { getMyStalls } from '../controllers/vendorController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = Router()

router.get('/stalls', authenticate, authorize('vendor', 'admin'), getMyStalls)

export default router
