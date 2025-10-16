import { createClient } from 'redis'
import { logger } from '../utils/logger'

let redisClient: any = null

export async function connectRedis() {
  try {
    // Skip Redis connection in development if not available
    logger.warn('⚠️ Redis connection skipped - Running without cache')
    return null

    // Uncomment below to enable Redis
    /*
    redisClient = createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379'
    })

    redisClient.on('error', (err: Error) => {
      logger.error('Redis Client Error:', err)
    })

    redisClient.on('connect', () => {
      logger.info('✅ Redis connected successfully')
    })

    await redisClient.connect()
    return redisClient
    */
  } catch (error) {
    logger.error('❌ Redis connection failed:', error)
    // Don't throw error - Redis is optional for basic functionality
    return null
  }
}

export function getRedisClient() {
  return redisClient
}

export async function disconnectRedis() {
  if (redisClient) {
    try {
      await redisClient.quit()
      logger.info('✅ Redis disconnected successfully')
    } catch (error) {
      logger.error('❌ Redis disconnection failed:', error)
    }
  }
}

// Cache helper functions
export class CacheService {
  static async get(key: string): Promise<string | null> {
    if (!redisClient) return null
    try {
      return await redisClient.get(key)
    } catch (error) {
      logger.error('Cache get error:', error)
      return null
    }
  }

  static async set(key: string, value: string, expireInSeconds?: number): Promise<void> {
    if (!redisClient) return
    try {
      if (expireInSeconds) {
        await redisClient.setEx(key, expireInSeconds, value)
      } else {
        await redisClient.set(key, value)
      }
    } catch (error) {
      logger.error('Cache set error:', error)
    }
  }

  static async del(key: string): Promise<void> {
    if (!redisClient) return
    try {
      await redisClient.del(key)
    } catch (error) {
      logger.error('Cache delete error:', error)
    }
  }

  static async exists(key: string): Promise<boolean> {
    if (!redisClient) return false
    try {
      const result = await redisClient.exists(key)
      return result === 1
    } catch (error) {
      logger.error('Cache exists error:', error)
      return false
    }
  }
}
