import { Router } from 'express'
import { getCategories, createCategory, deleteCategory } from '../controllers/categoryController.js'
import { authenticate, authorize } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { body } from 'express-validator'

const router = Router()

router.get('/', getCategories)
router.post('/', authenticate, authorize('admin'), body('name').trim().notEmpty(), validate, createCategory)
router.delete('/:id', authenticate, authorize('admin'), deleteCategory)

export default router
