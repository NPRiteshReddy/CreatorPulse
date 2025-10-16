import { Request, Response } from 'express'
import { db } from '../config/database'
import { logger } from '../utils/logger'
import { asyncHandler, createError } from '../middleware/errorHandler'
import { validateTwitterHandle, validateRSSUrl } from '../utils/helpers'

export const getSources = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { type } = req.query

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const whereClause: any = { userId }

  if (type && (type === 'twitter' || type === 'rss')) {
    whereClause.type = type
  }

  const sources = await db.source.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' }
  })

  res.json({
    sources
  })
})

export const createSource = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { type, value, name } = req.body

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Validate source type and value
  if (type === 'twitter') {
    if (!validateTwitterHandle(value)) {
      throw createError('Invalid Twitter handle format', 400)
    }
  } else if (type === 'rss') {
    if (!validateRSSUrl(value)) {
      throw createError('Invalid RSS URL format', 400)
    }
  } else {
    throw createError('Source type must be either "twitter" or "rss"', 400)
  }

  // Check if source already exists for this user
  const existingSource = await db.source.findFirst({
    where: {
      userId,
      value,
      type
    }
  })

  if (existingSource) {
    throw createError('Source already exists', 409)
  }

  // Create source
  const source = await db.source.create({
    data: {
      userId,
      type,
      value,
      name,
      status: 'pending'
    }
  })

  logger.info(`Source created: ${type} - ${value} for user ${userId}`)

  // TODO: Trigger source validation in background
  // await validateSourceInBackground(source.id)

  res.status(201).json({
    message: 'Source created successfully',
    source
  })
})

export const updateSource = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { id } = req.params
  const { name, isActive } = req.body

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Check if source exists and belongs to user
  const existingSource = await db.source.findFirst({
    where: {
      id,
      userId
    }
  })

  if (!existingSource) {
    throw createError('Source not found', 404)
  }

  // Update source
  const source = await db.source.update({
    where: { id },
    data: {
      ...(name && { name }),
      ...(typeof isActive === 'boolean' && { isActive })
    }
  })

  logger.info(`Source updated: ${id} for user ${userId}`)

  res.json({
    message: 'Source updated successfully',
    source
  })
})

export const deleteSource = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { id } = req.params

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Check if source exists and belongs to user
  const existingSource = await db.source.findFirst({
    where: {
      id,
      userId
    }
  })

  if (!existingSource) {
    throw createError('Source not found', 404)
  }

  // Delete source and related content
  await db.$transaction(async (tx: any) => {
    // Delete related content first
    await tx.content.deleteMany({
      where: { sourceId: id }
    })

    // Delete the source
    await tx.source.delete({
      where: { id }
    })
  })

  logger.info(`Source deleted: ${id} for user ${userId}`)

  res.json({
    message: 'Source deleted successfully'
  })
})

export const refreshSource = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { id } = req.params

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Check if source exists and belongs to user
  const existingSource = await db.source.findFirst({
    where: {
      id,
      userId
    }
  })

  if (!existingSource) {
    throw createError('Source not found', 404)
  }

  // Update source status to pending and lastChecked
  const source = await db.source.update({
    where: { id },
    data: {
      status: 'pending',
      lastChecked: new Date()
    }
  })

  logger.info(`Source refresh triggered: ${id} for user ${userId}`)

  // TODO: Trigger source validation in background
  // await validateSourceInBackground(id)

  res.json({
    message: 'Source refresh initiated',
    source
  })
})

export const getSourceStats = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const stats = await db.source.groupBy({
    by: ['type'],
    where: { userId },
    _count: {
      id: true
    }
  })

  const activeSources = await db.source.count({
    where: {
      userId,
      isActive: true,
      status: 'active'
    }
  })

  const errorSources = await db.source.count({
    where: {
      userId,
      status: 'error'
    }
  })

  const twitterCount = stats.find((s: any) => s.type === 'twitter')?._count.id || 0
  const rssCount = stats.find((s: any) => s.type === 'rss')?._count.id || 0

  res.json({
    stats: {
      total: twitterCount + rssCount,
      twitter: twitterCount,
      rss: rssCount,
      active: activeSources,
      errors: errorSources
    }
  })
})

export const sourceController = {
  getSources,
  createSource,
  updateSource,
  deleteSource,
  refreshSource,
  getSourceStats
}
