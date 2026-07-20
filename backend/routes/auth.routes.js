import { Router } from 'express'
import { register, login, logout, me, changePin } from '../controllers/auth.controller.js'
import { authMiddleware } from '../middleware/auth.middleware.js'

const router = Router()

router.post('/register', register)
router.post('/login', login)
router.post('/logout', authMiddleware, logout)
router.get('/me', authMiddleware, me)
router.post('/change-pin', authMiddleware, changePin)

export default router
