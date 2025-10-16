import { Router } from 'express'
import { sourceController } from '../controllers/sourceController'
import { authenticateToken } from '../middleware/auth'
import { handleValidationErrors, sanitizeInput } from '../middleware/validation'
import { 
  validateSource, 
  validateSourceUpdate, 
  validateSourceId,
  validatePagination 
} from '../utils/validation'

const router = Router()

// Apply authentication and input sanitization to all routes
router.use(authenticateToken)
router.use(sanitizeInput)

// Get all sources for the authenticated user
router.get(
  '/',
  validatePagination(),
  handleValidationErrors,
  sourceController.getSources
)

// Get source statistics
router.get(
  '/stats',
  sourceController.getSourceStats
)

// Create a new source
router.post(
  '/',
  validateSource(),
  handleValidationErrors,
  sourceController.createSource
)

// Update a source
router.put(
  '/:id',
  validateSourceId(),
  validateSourceUpdate(),
  handleValidationErrors,
  sourceController.updateSource
)

// Delete a source
router.delete(
  '/:id',
  validateSourceId(),
  handleValidationErrors,
  sourceController.deleteSource
)

// Refresh/validate a source
router.post(
  '/:id/refresh',
  validateSourceId(),
  handleValidationErrors,
  sourceController.refreshSource
)

export default router
