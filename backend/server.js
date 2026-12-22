import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'
import chatbotRouter from './routes/chatbotRoute.js'

// App Config
const app = express()
const port = process.env.PORT || 4000;
connectDB()
connectCloudinary()

// middlewares
app.set('trust proxy', 1)
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(express.json({ limit: '2mb' }))

// CORS: only your own frontends. Set FRONTEND_URL / ADMIN_URL (or CORS_ORIGINS=a,b,c) in the environment.
const allowedOrigins = [process.env.FRONTEND_URL, process.env.ADMIN_URL, ...(process.env.CORS_ORIGINS || '').split(',')]
    .map((s) => (s || '').trim().replace(/\/$/, '')).filter(Boolean)
if (allowedOrigins.length === 0) console.warn('WARNING: FRONTEND_URL/ADMIN_URL/CORS_ORIGINS not set -> CORS is open to every origin')
app.use(cors(allowedOrigins.length ? { origin: allowedOrigins } : undefined))

// brute-force protection on auth endpoints
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false, message: { success: false, message: 'Too many attempts. Try again later.' } })
app.use(['/api/user/login', '/api/user/register', '/api/user/admin'], authLimiter)
// the chatbot calls paid LLM APIs: stop anonymous cost-abuse
app.use('/api/chatbot', rateLimit({ windowMs: 60 * 60 * 1000, limit: 60, standardHeaders: true, legacyHeaders: false, message: { success: false, message: 'Too many chat requests. Try again later.' } }))

// api endpoints
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)
app.use('/api/chatbot', chatbotRouter)

app.get('/', (req, res) => {
    res.send("API Working")
})

app.listen(port, () => console.log('Server started on PORT : ' + port))