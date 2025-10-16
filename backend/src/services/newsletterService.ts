import { db } from '../config/database'
import { logger } from '../utils/logger'
import { extractExcerpt, countWords } from '../utils/helpers'

export interface NewsletterDraft {
  title: string
  content: string
  trends: Array<{
    topic: string
    description: string
    confidence: number
    sourceUrl?: string
  }>
}

export class NewsletterService {
  private static instance: NewsletterService

  private constructor() {}

  public static getInstance(): NewsletterService {
    if (!NewsletterService.instance) {
      NewsletterService.instance = new NewsletterService()
    }
    return NewsletterService.instance
  }

  async generateDraft(userId: string): Promise<NewsletterDraft> {
    try {
      logger.info(`Generating newsletter draft for user ${userId}`)

      // Get user's past newsletters for voice training
      const userNewsletters = await db.newsletter.findMany({
        where: { userId },
        orderBy: { publishedAt: 'desc' },
        take: 20,
        select: {
          title: true,
          content: true,
          publishedAt: true
        }
      })

      // Get recent content from user's sources
      const recentContent = await this.getRecentContent(userId)

      // Detect trends
      const trends = await this.detectTrends(userId, recentContent)

      // Generate newsletter using AI (mock implementation for now)
      const draft = await this.generateContentWithAI(userNewsletters, recentContent, trends)

      // Save draft to database
      const savedDraft = await db.draft.create({
        data: {
          userId,
          title: draft.title,
          content: draft.content,
          status: 'pending'
        }
      })

      // Save trends
      for (const trend of draft.trends) {
        await db.trend.create({
          data: {
            draftId: savedDraft.id,
            topic: trend.topic,
            description: trend.description,
            confidence: trend.confidence,
            sourceUrl: trend.sourceUrl
          }
        })
      }

      logger.info(`Successfully generated draft ${savedDraft.id} for user ${userId}`)

      return {
        ...draft,
        trends: draft.trends
      }
    } catch (error) {
      logger.error(`Error generating newsletter draft for user ${userId}:`, error)
      throw new Error('Failed to generate newsletter draft')
    }
  }

  private async getRecentContent(userId: string, daysBack: number = 7): Promise<any[]> {
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - daysBack)

    const content = await db.content.findMany({
      where: {
        source: {
          userId,
          isActive: true
        },
        publishedAt: {
          gte: cutoffDate
        }
      },
      include: {
        source: {
          select: {
            name: true,
            type: true
          }
        }
      },
      orderBy: {
        publishedAt: 'desc'
      },
      take: 100
    })

    return content
  }

  private async detectTrends(userId: string, content: any[]): Promise<any[]> {
    try {
      // Simple trend detection based on keyword frequency
      const keywordCount: { [key: string]: number } = {}
      const topicSources: { [key: string]: string[] } = {}

      for (const item of content) {
        const words = item.content.toLowerCase()
          .split(/\s+/)
          .filter((word: string) => word.length > 4)
          .filter((word: string) => !/^(this|that|with|from|they|been|have|were|said|each|which|their|time|will|about|there|could|other|after|first|well|also|where|much|some|very|when|come|here|just|like|long|make|many|over|such|take|than|them|these|so|use|her|him|two|more|go|no|way|may|say|she|use|our|man|new|now|old|see|him|two|way|who|boy|did|its|let|put|say|she|too|use)$/.test(word))

        for (const word of words) {
          keywordCount[word] = (keywordCount[word] || 0) + 1
          if (!topicSources[word]) {
            topicSources[word] = []
          }
          if (!topicSources[word].includes(item.source.name)) {
            topicSources[word].push(item.source.name)
          }
        }
      }

      // Get top keywords as trends
      const sortedKeywords = Object.entries(keywordCount)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)

      const trends = sortedKeywords.map(([topic, count]) => ({
        topic: topic.charAt(0).toUpperCase() + topic.slice(1),
        description: `Increased discussion around ${topic} with ${count} mentions across ${topicSources[topic].length} sources`,
        confidence: Math.min(95, (count / content.length) * 100),
        sourceUrl: content.find(c => c.content.toLowerCase().includes(topic))?.url
      }))

      return trends
    } catch (error) {
      logger.error('Error detecting trends:', error)
      return []
    }
  }

  private async generateContentWithAI(
    userNewsletters: any[],
    recentContent: any[],
    trends: any[]
  ): Promise<NewsletterDraft> {
    // Mock AI generation - in production, this would use OpenAI or similar
    const greeting = this.generateGreeting()
    const curatedStories = this.curateStories(recentContent)
    const trendsSection = this.formatTrends(trends)
    const closing = this.generateClosing()

    const content = `
${greeting}

${curatedStories}

**📈 Trends to Watch:**

${trendsSection}

${closing}
    `.trim()

    return {
      title: this.generateTitle(curatedStories),
      content,
      trends
    }
  }

  private generateGreeting(): string {
    const greetings = [
      "Good morning!",
      "Hello there!",
      "Welcome back!",
      "Hope you're having a great day!"
    ]
    return greetings[Math.floor(Math.random() * greetings.length)]
  }

  private curateStories(content: any[]): string {
    const selectedStories = content.slice(0, 5)
    
    let storiesText = "**🔥 Top Stories:**\n\n"
    
    selectedStories.forEach((story, index) => {
      const excerpt = extractExcerpt(story.content, 150)
      storiesText += `${index + 1}. **${story.title || 'Story'}** - ${excerpt}`
      if (story.url) {
        storiesText += `\n   [Read more](${story.url})`
      }
      storiesText += "\n\n"
    })

    return storiesText
  }

  private formatTrends(trends: any[]): string {
    if (trends.length === 0) {
      return "No significant trends detected this week."
    }

    let trendsText = ""
    trends.forEach((trend, index) => {
      trendsText += `• **${trend.topic}** - ${trend.description}`
      if (trend.sourceUrl) {
        trendsText += `\n  [Learn more](${trend.sourceUrl})`
      }
      trendsText += "\n\n"
    })

    return trendsText
  }

  private generateClosing(): string {
    const closings = [
      "That's it for this week! Keep creating amazing content.",
      "Thanks for reading! See you next time.",
      "Until next time, keep pushing boundaries!",
      "That's a wrap! Looking forward to more great content."
    ]
    return closings[Math.floor(Math.random() * closings.length)]
  }

  private generateTitle(curatedStories: string): string {
    // Simple title generation based on content
    const titles = [
      "Weekly Tech & Creator Roundup",
      "Latest Insights & Trends",
      "Creator Economy Updates",
      "Tech News & Innovation Digest",
      "Weekly Newsletter Update"
    ]
    return titles[Math.floor(Math.random() * titles.length)]
  }

  async scheduleDailyGeneration(): Promise<void> {
    try {
      logger.info('Starting scheduled newsletter generation')

      // Get all active users with daily frequency
      const users = await db.user.findMany({
        where: {
          frequency: 'daily'
        },
        select: {
          id: true,
          email: true,
          deliveryTime: true,
          timezone: true
        }
      })

      logger.info(`Found ${users.length} users for daily generation`)

      // Generate drafts for each user
      for (const user of users) {
        try {
          await this.generateDraft(user.id)
        } catch (error) {
          logger.error(`Error generating draft for user ${user.id}:`, error)
          continue
        }
      }

      logger.info('Completed scheduled newsletter generation')
    } catch (error) {
      logger.error('Error in scheduled newsletter generation:', error)
    }
  }

  async getDraftStats(userId: string): Promise<any> {
    const stats = await db.usageStats.findUnique({
      where: { userId }
    })

    const recentDrafts = await db.draft.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 10
    })

    return {
      totalDrafts: stats?.totalDrafts || 0,
      acceptedDrafts: stats?.acceptedDrafts || 0,
      averageReviewTime: stats?.averageReviewTime || 0,
      acceptanceRate: stats?.totalDrafts > 0 ? (stats.acceptedDrafts / stats.totalDrafts) * 100 : 0,
      recentDrafts
    }
  }
}
