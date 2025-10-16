import { Router } from 'express'
import { webhookController } from '../controllers/webhookController'
import { handleValidationErrors, sanitizeInput } from '../middleware/validation'

const router = Router()

// Apply input sanitization to all routes
router.use(sanitizeInput)

// Email webhooks (for delivery status, opens, clicks)
router.post('/email/delivery', webhookController.handleEmailDelivery)
router.post('/email/opens', webhookController.handleEmailOpens)
router.post('/email/clicks', webhookController.handleEmailClicks)

// Content webhooks (for external integrations)
router.post('/content/new', webhookController.handleNewContent)

// System webhooks (for monitoring)
router.post('/system/health', webhookController.handleSystemHealth)

export default router
