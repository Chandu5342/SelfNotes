import { Router } from 'express'
import { getProfile, updateProfile, deleteAccount } from '../controllers/profile.controller.js'

const router = Router()

router.get('/', getProfile)
router.put('/', updateProfile)
router.delete('/', deleteAccount)

export default router
