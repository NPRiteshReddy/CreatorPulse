import { Request, Response } from 'express'
import { db } from '../config/database'
import { logger } from '../utils/logger'
import { asyncHandler, createError } from '../middleware/errorHandler'

export const getOverview = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Get basic stats
  const [totalDrafts, acceptedDrafts, totalSources, activeSources] = await Promise.all([
    db.draft.count({ where: { userId } }),
    db.draft.count({ where: { userId, feedbackType: 'thumbs_up' } }),
    db.source.count({ where: { userId } }),
    db.source.count({ where: { userId, isActive: true, status: 'active' } })
  ])

  // Get usage stats
  const usageStats = await db.usageStats.findUnique({
    where: { userId }
  })

  const overview = {
    totalDrafts,
    acceptedDrafts,
    acceptanceRate: totalDrafts > 0 ? (acceptedDrafts / totalDrafts) * 100 : 0,
    totalSources,
    activeSources,
    averageReviewTime: usageStats?.averageReviewTime || 0,
    lastDraftAt: usageStats?.lastDraftAt
  }

  res.json({ overview })
})

export const getPerformance = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { days = 30 } = req.query

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const daysBack = Number(days)
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - daysBack)

  // Get drafts in date range
  const drafts = await db.draft.findMany({
    where: {
      userId,
      createdAt: {
        gte: startDate
      }
    },
    orderBy: { createdAt: 'asc' }
  })

  // Group by week
  const weeklyStats = []
  const weeks = Math.ceil(daysBack / 7)

  for (let i = 0; i < weeks; i++) {
    const weekStart = new Date(startDate)
    weekStart.setDate(weekStart.getDate() + (i * 7))
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekEnd.getDate() + 6)

    const weekDrafts = drafts.filter((draft: any) => 
      draft.createdAt >= weekStart && draft.createdAt <= weekEnd
    )

    const acceptedDrafts = weekDrafts.filter((draft: any) => draft.feedbackType === 'thumbs_up').length
    const averageReviewTime = weekDrafts.length > 0 
      ? weekDrafts.reduce((sum: number, draft: any) => sum + (draft.reviewTime || 0), 0) / weekDrafts.length
      : 0

    weeklyStats.push({
      week: `Week ${i + 1}`,
      drafts: weekDrafts.length,
      accepted: acceptedDrafts,
      reviewTime: Math.round(averageReviewTime)
    })
  }

  res.json({ performance: weeklyStats })
})

export const getTrendAnalysis = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { days = 30 } = req.query

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const daysBack = Number(days)
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - daysBack)

  // Get trends from recent drafts
  const trends = await db.trend.findMany({
    where: {
      draft: {
        userId
      },
      detectedAt: {
        gte: startDate
      }
    },
    orderBy: { confidence: 'desc' },
    take: 10
  })

  // Aggregate trends by topic
  const trendMap: { [key: string]: any } = {}
  
  for (const trend of trends) {
    const topic = trend.topic
    if (!trendMap[topic]) {
      trendMap[topic] = {
        topic,
        mentions: 0,
        confidence: 0,
        sources: new Set()
      }
    }
    
    trendMap[topic].mentions++
    trendMap[topic].confidence = Math.max(trendMap[topic].confidence, trend.confidence)
    if (trend.sourceUrl) {
      trendMap[topic].sources.add(trend.sourceUrl)
    }
  }

  const topTrends = Object.values(trendMap)
    .map(trend => ({
      topic: trend.topic,
      mentions: trend.mentions,
      confidence: trend.confidence,
      sources: Array.from(trend.sources).length
    }))
    .sort((a, b) => b.mentions - a.mentions)

  res.json({ trends: topTrends })
})

export const getSourcePerformance = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Get sources with content counts
  const sources = await db.source.findMany({
    where: { userId },
    include: {
      content: {
        select: {
          id: true
        }
      }
    }
  })

  const sourcePerformance = sources.map((source: any) => ({
    id: source.id,
    name: source.name,
    type: source.type,
    articles: source.content.length,
    status: source.status,
    lastChecked: source.lastChecked,
    relevance: source.content.length > 0 ? Math.min(100, source.content.length * 10) : 0
  })).sort((a: any, b: any) => b.articles - a.articles)

  res.json({ sources: sourcePerformance })
})

export const getEngagementMetrics = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { months = 6 } = req.query

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const monthsBack = Number(months)
  const startDate = new Date()
  startDate.setMonth(startDate.getMonth() - monthsBack)

  // Mock engagement data - in production, this would come from email analytics
  const monthlyEngagement = []
  for (let i = 0; i < monthsBack; i++) {
    const month = new Date()
    month.setMonth(month.getMonth() - (monthsBack - 1 - i))
    
    monthlyEngagement.push({
      month: month.toLocaleDateString('en-US', { month: 'short' }),
      openRate: 25 + Math.random() * 10, // 25-35%
      clickRate: 3 + Math.random() * 2,  // 3-5%
      baseline: 12 + Math.random() * 2   // 12-14%
    })
  }

  res.json({ engagement: monthlyEngagement })
})

export const exportData = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Get all user data
  const [user, sources, newsletters, drafts, feedback] = await Promise.all([
    db.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        deliveryTime: true,
        timezone: true,
        frequency: true,
        weekendDelivery: true
      }
    }),
    db.source.findMany({ where: { userId } }),
    db.newsletter.findMany({ where: { userId } }),
    db.draft.findMany({ where: { userId } }),
    db.feedback.findMany({ where: { userId } })
  ])

  const exportData = {
    user,
    sources,
    newsletters,
    drafts,
    feedback,
    exportedAt: new Date().toISOString()
  }

  res.json({ data: exportData })
})

export const analyticsController = {
  getOverview,
  getPerformance,
  getTrendAnalysis,
  getSourcePerformance,
  getEngagementMetrics,
  exportData
}
