import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import { db } from '../config/database'
import { logger } from '../utils/logger'
import { asyncHandler, createError } from '../middleware/errorHandler'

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

  res.json({ user })
})

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { name } = req.body

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const user = await db.user.update({
    where: { id: userId },
    data: {
      ...(name && { name })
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

  logger.info(`Profile updated for user ${userId}`)

  res.json({
    message: 'Profile updated successfully',
    user
  })
})

export const changePassword = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { currentPassword, newPassword } = req.body

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Get user with password
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { password: true }
  })

  if (!user) {
    throw createError('User not found', 404)
  }

  // Verify current password
  const isValidPassword = await bcrypt.compare(currentPassword, user.password)
  if (!isValidPassword) {
    throw createError('Current password is incorrect', 400)
  }

  // Hash new password
  const saltRounds = 12
  const hashedPassword = await bcrypt.hash(newPassword, saltRounds)

  // Update password
  await db.user.update({
    where: { id: userId },
    data: { password: hashedPassword }
  })

  logger.info(`Password changed for user ${userId}`)

  res.json({
    message: 'Password changed successfully'
  })
})

export const deleteAccount = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  // Delete user and all related data (cascade delete should handle this)
  await db.user.delete({
    where: { id: userId }
  })

  logger.info(`Account deleted for user ${userId}`)

  res.json({
    message: 'Account deleted successfully'
  })
})

export const getSettings = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const user = await db.user.findUnique({
    where: { id: userId },
    select: {
      deliveryTime: true,
      timezone: true,
      frequency: true,
      weekendDelivery: true
    }
  })

  if (!user) {
    throw createError('User not found', 404)
  }

  res.json({ settings: user })
})

export const updateSettings = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id
  const { deliveryTime, timezone, frequency, weekendDelivery } = req.body

  if (!userId) {
    throw createError('User not authenticated', 401)
  }

  const user = await db.user.update({
    where: { id: userId },
    data: {
      ...(deliveryTime && { deliveryTime }),
      ...(timezone && { timezone }),
      ...(frequency && { frequency }),
      ...(typeof weekendDelivery === 'boolean' && { weekendDelivery })
    },
    select: {
      deliveryTime: true,
      timezone: true,
      frequency: true,
      weekendDelivery: true
    }
  })

  logger.info(`Settings updated for user ${userId}`)

  res.json({
    message: 'Settings updated successfully',
    settings: user
  })
})

export const userController = {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
  getSettings,
  updateSettings
}
