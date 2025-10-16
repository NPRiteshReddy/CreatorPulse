import { body, param, query, ValidationChain } from 'express-validator'

// User validation
export const validateUserRegistration = (): ValidationChain[] => [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters long')
]

export const validateUserLogin = (): ValidationChain[] => [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
]

export const validateUserUpdate = (): ValidationChain[] => [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters long'),
  body('deliveryTime')
    .optional()
    .matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Delivery time must be in HH:MM format'),
  body('timezone')
    .optional()
    .isString()
    .withMessage('Timezone must be a valid string'),
  body('frequency')
    .optional()
    .isIn(['daily', 'weekly'])
    .withMessage('Frequency must be either "daily" or "weekly"'),
  body('weekendDelivery')
    .optional()
    .isBoolean()
    .withMessage('Weekend delivery must be a boolean value')
]

export const validatePasswordChange = (): ValidationChain[] => [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('New password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('New password must contain at least one uppercase letter, one lowercase letter, and one number'),
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error('Password confirmation does not match new password')
      }
      return true
    })
]

// Source validation
export const validateSource = (): ValidationChain[] => [
  body('type')
    .isIn(['twitter', 'rss'])
    .withMessage('Source type must be either "twitter" or "rss"'),
  body('value')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Source value must be between 1 and 500 characters long'),
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Source name must be between 1 and 100 characters long')
]

export const validateSourceUpdate = (): ValidationChain[] => [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Source name must be between 1 and 100 characters long'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean value')
]

export const validateSourceId = (): ValidationChain[] => [
  param('id')
    .isString()
    .withMessage('Source ID must be a valid string')
]

// Newsletter validation
export const validateNewsletterUpload = (): ValidationChain[] => [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Newsletter title must be between 1 and 200 characters long'),
  body('content')
    .trim()
    .isLength({ min: 100, max: 50000 })
    .withMessage('Newsletter content must be between 100 and 50,000 characters long'),
  body('publishedAt')
    .optional()
    .isISO8601()
    .withMessage('Published date must be a valid ISO 8601 date')
]

// Draft validation
export const validateDraftFeedback = (): ValidationChain[] => [
  body('feedback')
    .isIn(['thumbs_up', 'thumbs_down'])
    .withMessage('Feedback must be either "thumbs_up" or "thumbs_down"'),
  body('reviewTime')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Review time must be a non-negative integer')
]

export const validateDraftUpdate = (): ValidationChain[] => [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Draft title must be between 1 and 200 characters long'),
  body('content')
    .optional()
    .trim()
    .isLength({ min: 100, max: 50000 })
    .withMessage('Draft content must be between 100 and 50,000 characters long')
]

export const validateDraftId = (): ValidationChain[] => [
  param('id')
    .isString()
    .withMessage('Draft ID must be a valid string')
]

// Query validation
export const validatePagination = (): ValidationChain[] => [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100')
]

export const validateDateRange = (): ValidationChain[] => [
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('Start date must be a valid ISO 8601 date'),
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('End date must be a valid ISO 8601 date')
]

// Email validation
export const validateEmailSend = (): ValidationChain[] => [
  body('to')
    .isEmail()
    .normalizeEmail()
    .withMessage('Recipient email must be valid'),
  body('subject')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Email subject must be between 1 and 200 characters long'),
  body('content')
    .trim()
    .isLength({ min: 1, max: 50000 })
    .withMessage('Email content must be between 1 and 50,000 characters long')
]
