import { Router } from 'express'
import { getMenu, createMenuItem, updateMenuItem, deleteMenuItem } from '../controllers/menuController.js'
import { authenticate, authorize } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { menuItemValidator } from '../validators/stallValidators.js'

const router = Router({ mergeParams: true })

router.get('/:id/menu', getMenu)
router.post('/:id/menu', authenticate, authorize('vendor', 'admin'), menuItemValidator, validate, createMenuItem)
router.patch('/menu/:itemId', authenticate, authorize('vendor', 'admin'), updateMenuItem)
router.delete('/menu/:itemId', authenticate, authorize('vendor', 'admin'), deleteMenuItem)

export default router
