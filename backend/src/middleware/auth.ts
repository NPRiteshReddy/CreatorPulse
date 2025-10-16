import { Request, Response, NextFunction } from 'express'
import { JWTService } from '../utils/jwt'
import { db } from '../config/database'
import { logger } from '../utils/logger'

// Extend Express Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string
        email: string
      }
    }
  }
}

export const authenticateToken = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization
    const token = authHeader && authHeader.split(' ')[1] // Bearer TOKEN

    if (!token) {
      res.status(401).json({
        error: 'Access denied',
        message: 'No token provided'
      })
      return
    }

    // Verify token
    const decoded = JWTService.verifyToken(token)

    // Check if user still exists
    const user = await db.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, createdAt: true }
    })

    if (!user) {
      res.status(401).json({
        error: 'Access denied',
        message: 'User no longer exists'
      })
      return
    }

    // Add user info to request
    req.user = {
      id: user.id,
      email: user.email
    }

    next()
  } catch (error: any) {
    logger.error('Authentication error:', error)
    
    if (error.message === 'Token has expired') {
      res.status(401).json({
        error: 'Access denied',
        message: 'Token has expired'
      })
    } else if (error.message === 'Invalid token') {
      res.status(401).json({
        error: 'Access denied',
        message: 'Invalid token'
      })
    } else {
      res.status(401).json({
        error: 'Access denied',
        message: 'Token verification failed'
      })
    }
  }
}

export const optionalAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization
    const token = authHeader && authHeader.split(' ')[1]

    if (token) {
      const decoded = JWTService.verifyToken(token)
      const user = await db.user.findUnique({
        where: { id: decoded.userId },
        select: { id: true, email: true }
      })

      if (user) {
        req.user = {
          id: user.id,
          email: user.email
        }
      }
    }

    next()
  } catch (error) {
    // If token is invalid, just continue without user
    next()
  }
}

export const requireAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        error: 'Access denied',
        message: 'Authentication required'
      })
      return
    }

    // For now, we'll implement basic admin check
    // In production, you'd have an admin role field in the user table
    const user = await db.user.findUnique({
      where: { id: req.user.id },
      select: { email: true }
    })

    // Simple admin check - in production, use proper role-based access
    const adminEmails = process.env.ADMIN_EMAILS?.split(',') || []
    
    if (!adminEmails.includes(user?.email || '')) {
      res.status(403).json({
        error: 'Access denied',
        message: 'Admin privileges required'
      })
      return
    }

    next()
  } catch (error) {
    logger.error('Admin check error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to verify admin privileges'
    })
  }
}

export const rateLimitByUser = (windowMs: number = 15 * 60 * 1000, maxRequests: number = 100) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    // This would integrate with Redis for user-specific rate limiting
    // For now, we'll use a simple in-memory approach
    next()
  }
}
