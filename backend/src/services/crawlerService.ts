import axios from 'axios'
import * as cheerio from 'cheerio'
import Parser from 'rss-parser'
import { logger } from '../utils/logger'
import { db } from '../config/database'
import { extractTextFromHTML, extractExcerpt, countWords } from '../utils/helpers'

export interface CrawledContent {
  title?: string
  content: string
  url?: string
  publishedAt?: Date
  excerpt?: string
  wordCount?: number
}

export class CrawlerService {
  private static instance: CrawlerService
  private rssParser: Parser

  private constructor() {
    this.rssParser = new Parser({
      timeout: 10000,
      headers: {
        'User-Agent': 'CreatorPulse/1.0 (+https://creatorpulse.com)'
      }
    })
  }

  public static getInstance(): CrawlerService {
    if (!CrawlerService.instance) {
      CrawlerService.instance = new CrawlerService()
    }
    return CrawlerService.instance
  }

  async crawlRSSFeed(feedUrl: string): Promise<CrawledContent[]> {
    try {
      logger.info(`Crawling RSS feed: ${feedUrl}`)
      
      const feed = await this.rssParser.parseURL(feedUrl)
      const contents: CrawledContent[] = []

      for (const item of feed.items.slice(0, 20)) { // Limit to 20 most recent items
        try {
          const content = item.contentSnippet || item.content || item.summary || ''
          const cleanContent = extractTextFromHTML(content)
          
          if (cleanContent.length < 50) continue // Skip very short content

          const crawledContent: CrawledContent = {
            title: item.title,
            content: cleanContent,
            url: item.link,
            publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
            excerpt: extractExcerpt(cleanContent, 200),
            wordCount: countWords(cleanContent)
          }

          contents.push(crawledContent)
        } catch (itemError) {
          logger.warn(`Error processing RSS item: ${itemError}`)
          continue
        }
      }

      logger.info(`Successfully crawled ${contents.length} items from RSS feed`)
      return contents
    } catch (error) {
      logger.error(`Error crawling RSS feed ${feedUrl}:`, error)
      throw new Error(`Failed to crawl RSS feed: ${error}`)
    }
  }

  async crawlTwitterAccount(username: string): Promise<CrawledContent[]> {
    try {
      logger.info(`Crawling Twitter account: ${username}`)
      
      // For now, we'll use a mock implementation
      // In production, you would integrate with Twitter API or use web scraping
      const mockTweets: CrawledContent[] = [
        {
          title: `Tweet from @${username}`,
          content: `This is a sample tweet from @${username}. In a real implementation, this would fetch actual tweets using the Twitter API.`,
          url: `https://twitter.com/${username}/status/sample`,
          publishedAt: new Date(),
          excerpt: `Sample tweet from @${username}...`,
          wordCount: 25
        }
      ]

      logger.info(`Successfully crawled ${mockTweets.length} tweets from Twitter account`)
      return mockTweets
    } catch (error) {
      logger.error(`Error crawling Twitter account ${username}:`, error)
      throw new Error(`Failed to crawl Twitter account: ${error}`)
    }
  }

  async crawlSource(sourceId: string): Promise<void> {
    try {
      const source = await db.source.findUnique({
        where: { id: sourceId }
      })

      if (!source) {
        throw new Error(`Source with ID ${sourceId} not found`)
      }

      if (!source.isActive) {
        logger.info(`Skipping inactive source: ${sourceId}`)
        return
      }

      let crawledContents: CrawledContent[] = []

      if (source.type === 'rss') {
        crawledContents = await this.crawlRSSFeed(source.value)
      } else if (source.type === 'twitter') {
        const username = source.value.replace('@', '')
        crawledContents = await this.crawlTwitterAccount(username)
      }

      // Store crawled content
      for (const content of crawledContents) {
        try {
          await db.content.create({
            data: {
              sourceId: source.id,
              title: content.title,
              content: content.content,
              url: content.url,
              publishedAt: content.publishedAt
            }
          })
        } catch (contentError) {
          logger.warn(`Error storing content for source ${sourceId}:`, contentError)
          continue
        }
      }

      // Update source status and lastChecked
      await db.source.update({
        where: { id: sourceId },
        data: {
          status: 'active',
          lastChecked: new Date()
        }
      })

      logger.info(`Successfully processed ${crawledContents.length} items for source ${sourceId}`)
    } catch (error) {
      logger.error(`Error crawling source ${sourceId}:`, error)
      
      // Update source status to error
      await db.source.update({
        where: { id: sourceId },
        data: {
          status: 'error',
          lastChecked: new Date()
        }
      }).catch((updateError: any) => {
        logger.error(`Error updating source status:`, updateError)
      })
    }
  }

  async crawlAllActiveSources(): Promise<void> {
    try {
      logger.info('Starting crawl of all active sources')
      
      const activeSources = await db.source.findMany({
        where: {
          isActive: true,
          status: { in: ['active', 'pending', 'error'] }
        }
      })

      logger.info(`Found ${activeSources.length} active sources to crawl`)

      // Process sources in batches to avoid overwhelming the system
      const batchSize = 5
      for (let i = 0; i < activeSources.length; i += batchSize) {
        const batch = activeSources.slice(i, i + batchSize)
        
        await Promise.allSettled(
          batch.map((source: any) => this.crawlSource(source.id))
        )

        // Add delay between batches
        if (i + batchSize < activeSources.length) {
          await new Promise(resolve => setTimeout(resolve, 2000))
        }
      }

      logger.info('Completed crawling all active sources')
    } catch (error) {
      logger.error('Error in crawlAllActiveSources:', error)
    }
  }

  async validateSource(sourceId: string): Promise<boolean> {
    try {
      const source = await db.source.findUnique({
        where: { id: sourceId }
      })

      if (!source) {
        return false
      }

      if (source.type === 'rss') {
        // Validate RSS feed
        await this.rssParser.parseURL(source.value)
        return true
      } else if (source.type === 'twitter') {
        // Validate Twitter handle (basic check)
        const username = source.value.replace('@', '')
        return /^[a-zA-Z0-9_]{1,15}$/.test(username)
      }

      return false
    } catch (error) {
      logger.error(`Error validating source ${sourceId}:`, error)
      return false
    }
  }

  async cleanupOldContent(daysOld: number = 7): Promise<void> {
    try {
      const cutoffDate = new Date()
      cutoffDate.setDate(cutoffDate.getDate() - daysOld)

      const deletedCount = await db.content.deleteMany({
        where: {
          createdAt: {
            lt: cutoffDate
          }
        }
      })

      logger.info(`Cleaned up ${deletedCount.count} old content items`)
    } catch (error) {
      logger.error('Error cleaning up old content:', error)
    }
  }
}
