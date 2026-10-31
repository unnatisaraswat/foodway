import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import path from 'path'
import { fileURLToPath } from 'url'
import { env } from './config/env.js'
import { generalLimiter } from './middleware/rateLimit.js'
import { notFound, errorHandler } from './middleware/error.js'
import authRoutes from './routes/authRoutes.js'
import stallRoutes from './routes/stallRoutes.js'
import menuRoutes from './routes/menuRoutes.js'
import favoriteRoutes from './routes/favoriteRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import vendorRoutes from './routes/vendorRoutes.js'
import categoryRoutes from './routes/categoryRoutes.js'
import uploadRoutes from './routes/uploadRoutes.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

app.set('trust proxy', 1)
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({
  origin: env.clientUrl,
  credentials: true,
  methods: ['GET','POST','PATCH','DELETE','OPTIONS']
}))
app.disable('x-powered-by')
app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'))
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))
app.use('/api', generalLimiter)

app.get('/api/health', (req,res) => res.json({ success:true, message:'FoodWay API is running', environment: env.nodeEnv }))
app.use('/api/auth', authRoutes)
app.use('/api/stalls', stallRoutes)
app.use('/api/stalls', menuRoutes)
app.use('/api/stalls', reviewRoutes)
app.use('/api/favorites', favoriteRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/vendor', vendorRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/uploads', uploadRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
