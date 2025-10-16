'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Mail,
  Calendar,
  Download
} from 'lucide-react'

// Mock data
const mockAnalytics = {
  overview: {
    totalDrafts: 45,
    acceptedDrafts: 34,
    rejectedDrafts: 11,
    averageReviewTime: 14,
    acceptanceRate: 76,
    engagementUplift: 2.3
  },
  weeklyStats: [
    { week: 'Week 1', drafts: 5, accepted: 4, reviewTime: 18 },
    { week: 'Week 2', drafts: 7, accepted: 6, reviewTime: 15 },
    { week: 'Week 3', drafts: 8, accepted: 7, reviewTime: 12 },
    { week: 'Week 4', drafts: 6, accepted: 5, reviewTime: 10 },
    { week: 'Week 5', drafts: 7, accepted: 6, reviewTime: 11 },
    { week: 'Week 6', drafts: 8, accepted: 6, reviewTime: 14 },
    { week: 'Week 7', drafts: 4, accepted: 3, reviewTime: 16 }
  ],
  topTrends: [
    { topic: 'AI Content Creation', mentions: 23, confidence: 89 },
    { topic: 'Creator Economy', mentions: 18, confidence: 76 },
    { topic: 'Newsletter Platforms', mentions: 15, confidence: 82 },
    { topic: 'Productivity Tools', mentions: 12, confidence: 71 },
    { topic: 'Social Media Marketing', mentions: 10, confidence: 68 }
  ],
  sourcePerformance: [
    { source: '@techcrunch', type: 'twitter', articles: 45, relevance: 92 },
    { source: '@verge', type: 'twitter', articles: 38, relevance: 88 },
    { source: 'O\'Reilly Radar', type: 'rss', articles: 32, relevance: 85 },
    { source: 'Clean Coder Blog', type: 'rss', articles: 28, relevance: 79 },
    { source: '@producthunt', type: 'twitter', articles: 25, relevance: 74 }
  ],
  monthlyEngagement: [
    { month: 'Jan', openRate: 24.5, clickRate: 3.2, baseline: 12.1 },
    { month: 'Feb', openRate: 26.8, clickRate: 3.8, baseline: 11.8 },
    { month: 'Mar', openRate: 28.2, clickRate: 4.1, baseline: 12.3 },
    { month: 'Apr', openRate: 29.7, clickRate: 4.5, baseline: 11.9 },
    { month: 'May', openRate: 31.2, clickRate: 4.8, baseline: 12.0 }
  ]
}

export default function AnalyticsPage() {
  const formatPercentage = (value: number) => `${value}%`
  const formatTime = (minutes: number) => `${minutes}m`
  const formatMultiplier = (value: number) => `${value}x`

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
              <p className="mt-2 text-gray-600">
                Track your newsletter performance and engagement metrics.
              </p>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Mail className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Drafts</p>
                  <p className="text-2xl font-bold text-gray-900">{mockAnalytics.overview.totalDrafts}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ThumbsUp className="h-8 w-8 text-success-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Acceptance Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{formatPercentage(mockAnalytics.overview.acceptanceRate)}</p>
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
                  <p className="text-2xl font-bold text-gray-900">{formatTime(mockAnalytics.overview.averageReviewTime)}</p>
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
                  <p className="text-sm font-medium text-gray-600">Engagement Uplift</p>
                  <p className="text-2xl font-bold text-gray-900">{formatMultiplier(mockAnalytics.overview.engagementUplift)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Performance */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900">Weekly Performance</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAnalytics.weeklyStats.map((week, index) => (
                  <div key={week.week} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary-600">{index + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{week.week}</h3>
                        <p className="text-sm text-gray-500">{week.drafts} drafts generated</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{week.accepted}/{week.drafts}</p>
                        <p className="text-xs text-gray-500">accepted</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{formatTime(week.reviewTime)}</p>
                        <p className="text-xs text-gray-500">avg time</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Trends */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900">Top Trending Topics</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAnalytics.topTrends.map((trend, index) => (
                  <div key={trend.topic} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{trend.topic}</h3>
                        <p className="text-sm text-gray-500">{trend.mentions} mentions</p>
                      </div>
                    </div>
                    <Badge variant={trend.confidence > 80 ? 'success' : 'warning'}>
                      {formatPercentage(trend.confidence)}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Source Performance */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900">Source Performance</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAnalytics.sourcePerformance.map((source, index) => (
                  <div key={source.source} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-orange-600">{index + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{source.source}</h3>
                        <p className="text-sm text-gray-500">{source.articles} articles curated</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={source.relevance > 85 ? 'success' : 'warning'}>
                        {formatPercentage(source.relevance)}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">relevance</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Engagement Trends */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900">Engagement Trends</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAnalytics.monthlyEngagement.map((month) => (
                  <div key={month.month} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-gray-900">{month.month}</h3>
                      <Badge variant="primary">
                        {formatMultiplier((month.openRate / month.baseline))} uplift
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{formatPercentage(month.openRate)}</p>
                        <p className="text-xs text-gray-500">Open Rate</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{formatPercentage(month.clickRate)}</p>
                        <p className="text-xs text-gray-500">Click Rate</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{formatPercentage(month.baseline)}</p>
                        <p className="text-xs text-gray-500">Baseline</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Insights */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-900">Performance Insights</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-lg">
                <div className="flex items-center mb-3">
                  <TrendingUp className="h-6 w-6 text-green-600 mr-2" />
                  <h3 className="text-lg font-medium text-green-900">What's Working Well</h3>
                </div>
                <ul className="space-y-2 text-sm text-green-700">
                  <li>• Review time decreased by 44% over 7 weeks</li>
                  <li>• Acceptance rate consistently above 70%</li>
                  <li>• AI voice matching improved by 23%</li>
                  <li>• Engagement uplift of 2.3x vs baseline</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <div className="flex items-center mb-3">
                  <BarChart3 className="h-6 w-6 text-blue-600 mr-2" />
                  <h3 className="text-lg font-medium text-blue-900">Optimization Opportunities</h3>
                </div>
                <ul className="space-y-2 text-sm text-blue-700">
                  <li>• Consider adding more tech-focused sources</li>
                  <li>• Weekend content performance could improve</li>
                  <li>• Trend confidence scores trending upward</li>
                  <li>• Source diversity could be expanded</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
