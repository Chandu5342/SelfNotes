import { Router } from 'express'
import {
  createToolkitItem,
  getToolkitItems,
  getToolkitItemById,
  updateToolkitItem,
  deleteToolkitItem,
  toggleFavoriteToolkitItem,
} from '../controllers/toolkit.controller.js'

const router = Router()

router.get('/', getToolkitItems)
router.get('/:id', getToolkitItemById)
router.post('/', createToolkitItem)
router.put('/:id', updateToolkitItem)
router.delete('/:id', deleteToolkitItem)
router.patch('/:id/favorite', toggleFavoriteToolkitItem)

export default router
