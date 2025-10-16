'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Mail,
  Calendar,
  ArrowRight,
  ThumbsUp,
  ThumbsDown,
  Plus,
  Rss,
  Upload,
  Settings
} from 'lucide-react'

// Mock data - in real app, this would come from API
const mockStats = {
  totalDrafts: 24,
  acceptedDrafts: 18,
  averageReviewTime: 12,
  acceptanceRate: 75,
  lastDraftAt: new Date('2024-01-15T08:00:00Z')
}

const mockRecentDrafts = [
  {
    id: '1',
    title: 'AI Trends & Creator Economy Updates',
    status: 'delivered',
    createdAt: new Date('2024-01-15T08:00:00Z'),
    reviewTime: 8,
    feedback: 'thumbs_up' as const
  },
  {
    id: '2',
    title: 'Weekly Tech Roundup: AI & Productivity',
    status: 'delivered',
    createdAt: new Date('2024-01-14T08:00:00Z'),
    reviewTime: 15,
    feedback: 'thumbs_up' as const
  },
  {
    id: '3',
    title: 'Creator Tools & Market Insights',
    status: 'delivered',
    createdAt: new Date('2024-01-13T08:00:00Z'),
    reviewTime: 22,
    feedback: 'thumbs_down' as const
  }
]

const mockTrends = [
  {
    id: '1',
    topic: 'AI Content Creation',
    description: 'Rising interest in AI-powered content tools and automation',
    confidence: 85,
    sourceUrl: 'https://example.com'
  },
  {
    id: '2',
    topic: 'Creator Economy',
    description: 'Increased discussion around monetization strategies',
    confidence: 72,
    sourceUrl: 'https://example.com'
  },
  {
    id: '3',
    topic: 'Newsletter Platforms',
    description: 'Growing adoption of new newsletter publishing tools',
    confidence: 68,
    sourceUrl: 'https://example.com'
  }
]

export default function DashboardPage() {
  const formatTime = (date: Date) => {
    // Use consistent time formatting to avoid hydration mismatch
    const hour = date.getHours()
    const minute = date.getMinutes().toString().padStart(2, '0')
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minute} ${ampm}`
  }

  const formatDate = (date: Date) => {
    // Use consistent date formatting to avoid hydration mismatch
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const month = months[date.getMonth()]
    const day = date.getDate()
    return `${month} ${day}`
  }

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome back! Here's your newsletter performance overview.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Mail className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Drafts</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.totalDrafts}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-8 w-8 text-success-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Acceptance Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.acceptanceRate}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Clock className="h-8 w-8 text-warning-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Review Time</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.averageReviewTime}m</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <TrendingUp className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Last Draft</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatTime(mockStats.lastDraftAt)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Drafts */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Recent Drafts</h2>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentDrafts.map((draft) => (
                  <div key={draft.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{draft.title}</h3>
                      <div className="flex items-center mt-1 space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(draft.createdAt)}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {draft.reviewTime}m
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {draft.feedback === 'thumbs_up' ? (
                        <ThumbsUp className="h-5 w-5 text-success-600" />
                      ) : (
                        <ThumbsDown className="h-5 w-5 text-error-600" />
                      )}
                      <Badge variant={draft.feedback === 'thumbs_up' ? 'success' : 'error'}>
                        {draft.feedback === 'thumbs_up' ? 'Accepted' : 'Rejected'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Trending Topics */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Trending Topics</h2>
                <Button variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Source
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTrends.map((trend) => (
                  <div key={trend.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{trend.topic}</h3>
                        <p className="mt-1 text-sm text-gray-600">{trend.description}</p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Badge variant={trend.confidence > 75 ? 'success' : 'warning'}>
                          {trend.confidence}%
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex-col">
                  <Rss className="h-6 w-6 mb-2" />
                  Manage Sources
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Upload className="h-6 w-6 mb-2" />
                  Upload Voice Samples
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Settings className="h-6 w-6 mb-2" />
                  Delivery Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
