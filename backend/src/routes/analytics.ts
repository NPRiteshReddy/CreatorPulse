import { Router } from 'express'
import { analyticsController } from '../controllers/analyticsController'
import { authenticateToken } from '../middleware/auth'
import { handleValidationErrors, sanitizeInput } from '../middleware/validation'
import { 
  validateDateRange,
  validatePagination 
} from '../utils/validation'

const router = Router()

// Apply authentication and input sanitization to all routes
router.use(authenticateToken)
router.use(sanitizeInput)

// Get analytics overview
router.get('/overview', analyticsController.getOverview)

// Get performance metrics
router.get('/performance', analyticsController.getPerformance)

// Get trend analysis
router.get('/trends', analyticsController.getTrendAnalysis)

// Get source performance
router.get('/sources', analyticsController.getSourcePerformance)

// Get engagement metrics
router.get('/engagement', analyticsController.getEngagementMetrics)

// Export analytics data
router.get('/export', analyticsController.exportData)

export default router
