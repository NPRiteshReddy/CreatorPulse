import { Router } from 'express'
import { newsletterController } from '../controllers/newsletterController'
import { authenticateToken } from '../middleware/auth'
import { handleValidationErrors, sanitizeInput } from '../middleware/validation'
import { 
  validateNewsletterUpload,
  validatePagination 
} from '../utils/validation'
import multer from 'multer'

const router = Router()

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760') // 10MB default
  },
  fileFilter: (req, file, cb) => {
    // Accept text files and markdown
    if (file.mimetype === 'text/plain' || 
        file.mimetype === 'text/markdown' ||
        file.originalname.endsWith('.txt') ||
        file.originalname.endsWith('.md')) {
      cb(null, true)
    } else {
      cb(new Error('Only .txt and .md files are allowed'))
    }
  }
})

// Apply authentication and input sanitization to all routes
router.use(authenticateToken)
router.use(sanitizeInput)

// Get user's newsletters
router.get('/',
  validatePagination(),
  handleValidationErrors,
  newsletterController.getNewsletters
)

// Upload newsletter for voice training
router.post('/upload',
  upload.array('files', 10), // Allow up to 10 files
  validateNewsletterUpload(),
  handleValidationErrors,
  newsletterController.uploadNewsletters
)

// Delete newsletter
router.delete('/:id', newsletterController.deleteNewsletter)

// Get newsletter stats
router.get('/stats', newsletterController.getNewsletterStats)

export default router
