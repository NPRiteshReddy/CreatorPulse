import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import { db } from '../config/database'
import { JWTService } from '../utils/jwt'
import { logger } from '../utils/logger'
import { asyncHandler, createError } from '../middleware/errorHandler'
import { CacheService } from '../config/redis'

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { email, password, name } = req.body

  // Check if user already exists
  const existingUser = await db.user.findUnique({
    where: { email }
  })

  if (existingUser) {
    throw createError('User with this email already exists', 409)
  }

  // Hash password
  const saltRounds = 12
  const hashedPassword = await bcrypt.hash(password, saltRounds)

  // Create user
  const user = await db.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
    },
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
  })

  // Create initial usage stats
  await db.usageStats.create({
    data: {
      userId: user.id
    }
  })

  // Generate tokens
  const token = JWTService.generateToken({
    userId: user.id,
    email: user.email
  })

  const refreshToken = JWTService.generateRefreshToken({
    userId: user.id,
    email: user.email
  })

  // Cache tokens (optional, for token revocation)
  await CacheService.set(`refresh_token:${user.id}`, refreshToken, 30 * 24 * 60 * 60) // 30 days

  logger.info(`New user registered: ${user.email}`)

  res.status(201).json({
    message: 'User registered successfully',
    user,
    token,
    refreshToken
  })
})

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body

  // Find user
  const user = await db.user.findUnique({
    where: { email }
  })

  if (!user) {
    throw createError('Invalid email or password', 401)
  }

  // Verify password
  const isValidPassword = await bcrypt.compare(password, user.password)

  if (!isValidPassword) {
    throw createError('Invalid email or password', 401)
  }

  // Generate tokens
  const token = JWTService.generateToken({
    userId: user.id,
    email: user.email
  })

  const refreshToken = JWTService.generateRefreshToken({
    userId: user.id,
    email: user.email
  })

  // Cache refresh token
  await CacheService.set(`refresh_token:${user.id}`, refreshToken, 30 * 24 * 60 * 60) // 30 days

  // Update last login (you might want to add this field to your schema)
  await db.user.update({
    where: { id: user.id },
    data: { updatedAt: new Date() }
  })

  logger.info(`User logged in: ${user.email}`)

  res.json({
    message: 'Login successful',
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      deliveryTime: user.deliveryTime,
      timezone: user.timezone,
      frequency: user.frequency,
      weekendDelivery: user.weekendDelivery
    },
    token,
    refreshToken
  })
})

export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body

  if (!refreshToken) {
    throw createError('Refresh token is required', 400)
  }

  // Verify refresh token
  const decoded = JWTService.verifyRefreshToken(refreshToken)

  // Check if refresh token exists in cache
  const cachedToken = await CacheService.get(`refresh_token:${decoded.userId}`)
  if (cachedToken !== refreshToken) {
    throw createError('Invalid refresh token', 401)
  }

  // Find user
  const user = await db.user.findUnique({
    where: { id: decoded.userId },
    select: {
      id: true,
      email: true,
      name: true,
      deliveryTime: true,
      timezone: true,
      frequency: true,
      weekendDelivery: true
    }
  })

  if (!user) {
    throw createError('User not found', 404)
  }

  // Generate new tokens
  const newToken = JWTService.generateToken({
    userId: user.id,
    email: user.email
  })

  const newRefreshToken = JWTService.generateRefreshToken({
    userId: user.id,
    email: user.email
  })

  // Update cached refresh token
  await CacheService.set(`refresh_token:${user.id}`, newRefreshToken, 30 * 24 * 60 * 60) // 30 days

  res.json({
    message: 'Tokens refreshed successfully',
    token: newToken,
    refreshToken: newRefreshToken
  })
})

export const logout = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id

  if (userId) {
    // Remove refresh token from cache
    await CacheService.del(`refresh_token:${userId}`)
    logger.info(`User logged out: ${req.user?.email}`)
  }

  res.json({
    message: 'Logout successful'
  })
})

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  const { email } = req.body

  // Find user
  const user = await db.user.findUnique({
    where: { email }
  })

  // Always return success to prevent email enumeration
  if (!user) {
    res.json({
      message: 'If an account with that email exists, we have sent a password reset link.'
    })
    return
  }

  // Generate reset token
  const resetToken = JWTService.generateToken({
    userId: user.id,
    email: user.email
  })

  // Cache reset token (expires in 1 hour)
  await CacheService.set(`reset_token:${user.id}`, resetToken, 60 * 60) // 1 hour

  // TODO: Send password reset email
  logger.info(`Password reset requested for: ${user.email}`)

  res.json({
    message: 'If an account with that email exists, we have sent a password reset link.'
  })
})

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  const { token, newPassword } = req.body

  if (!token || !newPassword) {
    throw createError('Token and new password are required', 400)
  }

  // Verify reset token
  const decoded = JWTService.verifyToken(token)

  // Check if reset token exists in cache
  const cachedToken = await CacheService.get(`reset_token:${decoded.userId}`)
  if (cachedToken !== token) {
    throw createError('Invalid or expired reset token', 401)
  }

  // Hash new password
  const saltRounds = 12
  const hashedPassword = await bcrypt.hash(newPassword, saltRounds)

  // Update user password
  await db.user.update({
    where: { id: decoded.userId },
    data: { password: hashedPassword }
  })

  // Remove reset token from cache
  await CacheService.del(`reset_token:${decoded.userId}`)

  logger.info(`Password reset successful for user: ${decoded.email}`)

  res.json({
    message: 'Password reset successfully'
  })
})

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const user = await db.user.findUnique({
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
  })

  if (!user) {
    throw createError('User not found', 404)
  }

  res.json({
    user
  })
})

export const authController = {
  register,
  login,
  refreshToken,
  logout,
  forgotPassword,
  resetPassword,
  getProfile
}
