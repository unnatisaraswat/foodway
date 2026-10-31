import multer from 'multer'
import path from 'path'
import { ApiError } from '../utils/ApiError.js'

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
    cb(null, `${unique}${path.extname(file.originalname).toLowerCase()}`)
  }
})

export const upload = multer({
  storage,
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.webp']
    const extension = path.extname(file.originalname).toLowerCase()
    if (!allowed.includes(extension)) {
      return cb(new ApiError(422, 'Only JPG, JPEG, PNG, and WEBP images are allowed'))
    }
    cb(null, true)
  }
})
