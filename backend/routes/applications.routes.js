import { Router } from 'express'
import {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  applicationStats,
} from '../controllers/applications.controller.js'

const router = Router()

router.get('/', getApplications)
router.get('/stats', applicationStats)
router.get('/:id', getApplicationById)
router.post('/', createApplication)
router.put('/:id', updateApplication)
router.delete('/:id', deleteApplication)

export default router
