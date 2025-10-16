import { Router } from 'express'
import { userController } from '../controllers/userController'
import { authenticateToken } from '../middleware/auth'
import { handleValidationErrors, sanitizeInput } from '../middleware/validation'
import { 
  validateUserUpdate, 
  validatePasswordChange 
} from '../utils/validation'

const router = Router()

// Apply authentication and input sanitization to all routes
router.use(authenticateToken)
router.use(sanitizeInput)

// Get user profile
router.get('/profile', userController.getProfile)

// Update user profile
router.put('/profile', 
  validateUserUpdate(),
  handleValidationErrors,
  userController.updateProfile
)

// Change password
router.post('/change-password',
  validatePasswordChange(),
  handleValidationErrors,
  userController.changePassword
)

// Delete account
router.delete('/account', userController.deleteAccount)

// Get user settings
router.get('/settings', userController.getSettings)

// Update user settings
router.put('/settings',
  validateUserUpdate(),
  handleValidationErrors,
  userController.updateSettings
)

export default router
