import { Router } from 'express'
import { draftController } from '../controllers/draftController'
import { authenticateToken } from '../middleware/auth'
import { handleValidationErrors, sanitizeInput } from '../middleware/validation'
import { 
  validateDraftFeedback,
  validateDraftUpdate,
  validateDraftId,
  validatePagination 
} from '../utils/validation'

const router = Router()

// Apply authentication and input sanitization to all routes
router.use(authenticateToken)
router.use(sanitizeInput)

// Get user's drafts
router.get('/',
  validatePagination(),
  handleValidationErrors,
  draftController.getDrafts
)

// Get specific draft
router.get('/:id',
  validateDraftId(),
  handleValidationErrors,
  draftController.getDraft
)

// Update draft
router.put('/:id',
  validateDraftId(),
  validateDraftUpdate(),
  handleValidationErrors,
  draftController.updateDraft
)

// Submit feedback for draft
router.post('/:id/feedback',
  validateDraftId(),
  validateDraftFeedback(),
  handleValidationErrors,
  draftController.submitFeedback
)

// Get draft stats
router.get('/stats/overview', draftController.getDraftStats)

export default router
