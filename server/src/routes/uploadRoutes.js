import { Router } from 'express'
import { authenticate, authorize } from '../middleware/auth.js'
import { upload } from '../middleware/upload.js'

const router = Router()

router.post('/images', authenticate, authorize('vendor', 'admin'), upload.single('image'), (req, res) => {
  if (!req.file) return res.status(422).json({ success: false, message: 'No image uploaded' })
  res.status(201).json({ success: true, url: `/uploads/${req.file.filename}` })
})

export default router
