import { Request, Response } from 'express'
import { db } from '../config/database'
import { logger } from '../utils/logger'
import { asyncHandler, createError } from '../middleware/errorHandler'
import { countWords } from '../utils/helpers'

export const getNewsletters = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { page = 1, limit = 10 } = req.query

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const skip = (Number(page) - 1) * Number(limit)

  const newsletters = await db.newsletter.findMany({
    where: { userId },
    orderBy: { publishedAt: 'desc' },
    skip,
    take: Number(limit)
  })

  const total = await db.newsletter.count({
    where: { userId }
  })

  res.json({
    newsletters,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / Number(limit))
    }
  })
})

export const uploadNewsletters = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const files = req.files as Express.Multer.File[]

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  if (!files || files.length === 0) {
    throw createError('No files provided', 400)
  }

  const uploadedNewsletters = []

  for (const file of files) {
    try {
      const content = file.buffer.toString('utf-8')
      const wordCount = countWords(content)

      if (wordCount < 100) {
        logger.warn(`Skipping file ${file.originalname}: too short (${wordCount} words)`)
        continue
      }

      const newsletter = await db.newsletter.create({
        data: {
          userId,
          title: file.originalname.replace(/\.(txt|md)$/, ''),
          content,
          wordCount,
          publishedAt: new Date()
        }
      })

      uploadedNewsletters.push({
        id: newsletter.id,
        title: newsletter.title,
        wordCount: newsletter.wordCount
      })

      logger.info(`Newsletter uploaded: ${file.originalname} (${wordCount} words)`)
    } catch (error) {
      logger.error(`Error processing file ${file.originalname}:`, error)
      continue
    }
  }

  res.json({
    message: `${uploadedNewsletters.length} newsletters uploaded successfully`,
    newsletters: uploadedNewsletters
  })
})

export const deleteNewsletter = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { id } = req.params

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Check if newsletter exists and belongs to user
  const newsletter = await db.newsletter.findFirst({
    where: {
      id,
      userId
    }
  })

  if (!newsletter) {
    throw createError('Newsletter not found', 404)
  }

  await db.newsletter.delete({
    where: { id }
  })

  logger.info(`Newsletter deleted: ${id} by user ${userId}`)

  res.json({
    message: 'Newsletter deleted successfully'
  })
})

export const getNewsletterStats = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const totalNewsletters = await db.newsletter.count({
    where: { userId }
  })

  const totalWords = await db.newsletter.aggregate({
    where: { userId },
    _sum: {
      wordCount: true
    }
  })

  const averageWords = totalNewsletters > 0 
    ? Math.round((totalWords._sum.wordCount || 0) / totalNewsletters)
    : 0

  res.json({
    stats: {
      totalNewsletters,
      totalWords: totalWords._sum.wordCount || 0,
      averageWords
    }
  })
})

export const newsletterController = {
  getNewsletters,
  uploadNewsletters,
  deleteNewsletter,
  getNewsletterStats
}
