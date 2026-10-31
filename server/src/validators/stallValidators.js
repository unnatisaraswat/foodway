import { body } from 'express-validator'

export const stallValidator = [
  body('name').trim().notEmpty().withMessage('Stall name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('signatureDish').trim().notEmpty().withMessage('Signature dish is required'),
  body('address').trim().notEmpty().withMessage('Address is required'),
  body('area').trim().notEmpty().withMessage('Area is required'),
  body('location.coordinates').isArray({ min: 2, max: 2 }).withMessage('Coordinates must be [longitude, latitude]'),
  body('location.coordinates.*').isFloat(),
  body('priceRange').optional().isIn(['budget', 'moderate', 'premium']),
  body('hours.open').optional().matches(/^([01]\d|2[0-3]):[0-5]\d$/),
  body('hours.close').optional().matches(/^([01]\d|2[0-3]):[0-5]\d$/)
]

export const menuItemValidator = [
  body('name').trim().notEmpty().withMessage('Item name is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be zero or greater'),
  body('category').optional().trim()
]

export const reviewValidator = [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').trim().isLength({ min: 10, max: 1000 }).withMessage('Review must be 10–1000 characters')
]
