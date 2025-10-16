import { Request, Response } from 'express'
import { db } from '../config/database'
import { logger } from '../utils/logger'
import { asyncHandler, createError } from '../middleware/errorHandler'
import { NewsletterService } from '../services/newsletterService'

export const getDrafts = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { page = 1, limit = 10 } = req.query

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const skip = (Number(page) - 1) * Number(limit)

  const drafts = await db.draft.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    skip,
    take: Number(limit),
    include: {
      trends: true
    }
  })

  const total = await db.draft.count({
    where: { userId }
  })

  res.json({
    drafts,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / Number(limit))
    }
  })
})

export const getDraft = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { id } = req.params

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const draft = await db.draft.findFirst({
    where: {
      id,
      userId
    },
    include: {
      trends: true
    }
  })

  if (!draft) {
    throw createError('Draft not found', 404)
  }

  res.json({ draft })
})

export const updateDraft = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { id } = req.params
  const { title, content } = req.body

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Check if draft exists and belongs to user
  const existingDraft = await db.draft.findFirst({
    where: {
      id,
      userId
    }
  })

  if (!existingDraft) {
    throw createError('Draft not found', 404)
  }

  const draft = await db.draft.update({
    where: { id },
    data: {
      ...(title && { title }),
      ...(content && { content })
    },
    include: {
      trends: true
    }
  })

  logger.info(`Draft updated: ${id} by user ${userId}`)

  res.json({
    message: 'Draft updated successfully',
    draft
  })
})

export const submitFeedback = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { id } = req.params
  const { feedback, reviewTime } = req.body

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Check if draft exists and belongs to user
  const existingDraft = await db.draft.findFirst({
    where: {
      id,
      userId
    }
  })

  if (!existingDraft) {
    throw createError('Draft not found', 404)
  }

  // Update draft with feedback
  const draft = await db.draft.update({
    where: { id },
    data: {
      feedback,
      reviewTime,
      status: feedback === 'thumbs_up' ? 'accepted' : 'rejected'
    }
  })

  // Create feedback record
  await db.feedback.create({
    data: {
      userId,
      draftId: id,
      type: feedback,
      content: `Draft ${feedback}`
    }
  })

  // Update usage stats
  await db.usageStats.upsert({
    where: { userId },
    update: {
      totalDrafts: { increment: 1 },
      ...(feedback === 'thumbs_up' && { acceptedDrafts: { increment: 1 } }),
      ...(reviewTime && {
        averageReviewTime: {
          set: existingDraft.reviewTime 
            ? (existingDraft.reviewTime + reviewTime) / 2
            : reviewTime
        }
      }),
      lastDraftAt: new Date()
    },
    create: {
      userId,
      totalDrafts: 1,
      acceptedDrafts: feedback === 'thumbs_up' ? 1 : 0,
      averageReviewTime: reviewTime || 0,
      lastDraftAt: new Date()
    }
  })

  logger.info(`Feedback submitted for draft ${id}: ${feedback}`)

  res.json({
    message: 'Feedback submitted successfully',
    draft
  })
})

export const getDraftStats = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const newsletterService = NewsletterService.getInstance()
  const stats = await newsletterService.getDraftStats(userId)

  res.json({ stats })
})

export const draftController = {
  getDrafts,
  getDraft,
  updateDraft,
  submitFeedback,
  getDraftStats
}
