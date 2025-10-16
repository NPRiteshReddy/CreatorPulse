export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
  deliveryTime: string
  timezone: string
}

export interface Source {
  id: string
  type: 'twitter' | 'rss'
  value: string
  name: string
  isActive: boolean
  lastChecked?: Date
}

export interface Newsletter {
  id: string
  title: string
  content: string
  publishedAt: Date
  wordCount: number
}

export interface Draft {
  id: string
  title: string
  content: string
  status: 'pending' | 'delivered' | 'accepted' | 'rejected'
  createdAt: Date
  deliveredAt?: Date
  reviewTime?: number // in minutes
  feedback?: 'thumbs_up' | 'thumbs_down'
}

export interface Trend {
  id: string
  topic: string
  description: string
  confidence: number
  sourceUrl: string
  detectedAt: Date
}

export interface UsageStats {
  totalDrafts: number
  acceptedDrafts: number
  averageReviewTime: number
  acceptanceRate: number
  lastDraftAt?: Date
}

export interface OnboardingStep {
  id: string
  title: string
  description: string
  completed: boolean
  component: string
}

export interface AuthFormData {
  email: string
  password: string
  name?: string
}

export interface SourceFormData {
  type: 'twitter' | 'rss'
  value: string
  name: string
}

export interface DeliverySettings {
  time: string
  timezone: string
  email: string
  frequency: 'daily' | 'weekly'
}
