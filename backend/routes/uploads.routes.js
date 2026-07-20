import { Router } from 'express'
import multer from 'multer'
import { uploadResume } from '../controllers/uploads.controller.js'

const router = Router()
const upload = multer({ storage: multer.memoryStorage() })

router.post('/resume', upload.single('file'), uploadResume)

export default router
