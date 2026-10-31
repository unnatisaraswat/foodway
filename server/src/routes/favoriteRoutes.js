import { Router } from 'express'
import { getFavorites, addFavorite, removeFavorite } from '../controllers/favoriteController.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.get('/', authenticate, getFavorites)
router.post('/:stallId', authenticate, addFavorite)
router.delete('/:stallId', authenticate, removeFavorite)

export default router
