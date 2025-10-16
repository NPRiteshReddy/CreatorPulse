import { Router } from 'express'
import { authController } from '../controllers/authController'
import { authenticateToken } from '../middleware/auth'
import { handleValidationErrors, sanitizeInput } from '../middleware/validation'
import { 
  validateUserRegistration, 
  validateUserLogin,
  validatePasswordChange 
} from '../utils/validation'

const router = Router()

// Apply input sanitization to all routes
router.use(sanitizeInput)

// Public routes
router.post(
  '/register',
  validateUserRegistration(),
  handleValidationErrors,
  authController.register
)

router.post(
  '/login',
  validateUserLogin(),
  handleValidationErrors,
  authController.login
)

router.post(
  '/refresh',
  authController.refreshToken
)

router.post(
  '/forgot-password',
  authController.forgotPassword
)

router.post(
  '/reset-password',
  authController.resetPassword
)

// Protected routes
router.post(
  '/logout',
  authenticateToken,
  authController.logout
)

router.get(
  '/profile',
  authenticateToken,
  authController.getProfile
)

export default router
