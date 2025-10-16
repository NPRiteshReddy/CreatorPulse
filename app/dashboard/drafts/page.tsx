'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  Mail, 
  ThumbsUp, 
  ThumbsDown, 
  Edit3,
  Send,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw
} from 'lucide-react'

interface Draft {
  id: string
  title: string
  content: string
  status: 'pending' | 'delivered' | 'accepted' | 'rejected'
  createdAt: Date
  deliveredAt?: Date
  reviewTime?: number
  feedback?: 'thumbs_up' | 'thumbs_down'
  trends: Array<{
    topic: string
    description: string
    confidence: number
    sourceUrl: string
  }>
}

// Mock data
const mockDrafts: Draft[] = [
  {
    id: '1',
    title: 'AI Trends & Creator Economy Updates',
    content: `Good morning! 

Here's what's happening in the world of AI and creator tools this week:

**🔥 Top Stories:**

1. **OpenAI releases GPT-4 Turbo with improved reasoning** - The latest model shows significant improvements in code generation and logical reasoning tasks. This could revolutionize how creators approach content planning and research.

2. **Substack introduces new analytics dashboard** - Creators can now see detailed engagement metrics including read-through rates and subscriber growth patterns. This data will help optimize content strategy.

3. **AI-powered writing assistants see 300% growth** - Tools like CreatorPulse are helping independent creators scale their content production while maintaining authenticity.

**📈 Trends to Watch:**

• **Voice Cloning Technology** - New tools allow creators to generate audio content in their own voice, opening up podcast opportunities without recording time.

• **Automated Content Curation** - AI systems are getting better at understanding context and relevance, making personalized content recommendations more accurate.

• **Creator Economy Platforms** - New platforms are emerging that focus specifically on helping creators monetize their expertise through courses and consulting.

That's it for this week! Keep creating amazing content.

Best,
John`,
    status: 'delivered',
    createdAt: new Date('2024-01-15T08:00:00Z'),
    deliveredAt: new Date('2024-01-15T08:00:00Z'),
    reviewTime: 8,
    feedback: 'thumbs_up',
    trends: [
      {
        topic: 'AI Content Creation',
        description: 'Rising interest in AI-powered content tools and automation',
        confidence: 85,
        sourceUrl: 'https://example.com'
      },
      {
        topic: 'Creator Economy',
        description: 'Increased discussion around monetization strategies',
        confidence: 72,
        sourceUrl: 'https://example.com'
      }
    ]
  },
  {
    id: '2',
    title: 'Weekly Tech Roundup: Productivity & Automation',
    content: `Hi there!

This week's roundup focuses on productivity tools and automation trends:

**🚀 Featured Stories:**

1. **Notion AI expands capabilities** - The workspace tool now includes better integration with external data sources and improved template generation.

2. **Zapier launches new automation templates** - Pre-built workflows for creators and small businesses are now available, making automation more accessible.

3. **Google Workspace adds AI features** - Gmail and Docs now include AI-powered writing suggestions and smart replies.

**💡 Quick Tips:**

• Use automation to handle repetitive tasks like social media posting
• Set up workflows to capture and organize content ideas
• Leverage AI tools for initial research and outline generation

**📊 Market Update:**

The productivity software market continues to grow, with particular interest in tools that combine AI capabilities with existing workflows.

Until next time,
John`,
    status: 'delivered',
    createdAt: new Date('2024-01-14T08:00:00Z'),
    deliveredAt: new Date('2024-01-14T08:00:00Z'),
    reviewTime: 15,
    feedback: 'thumbs_up',
    trends: [
      {
        topic: 'Productivity Tools',
        description: 'Growing demand for AI-enhanced productivity solutions',
        confidence: 78,
        sourceUrl: 'https://example.com'
      }
    ]
  },
  {
    id: '3',
    title: 'Creator Tools & Market Insights',
    content: `Hello everyone!

Today we're diving into the latest creator tools and market trends:

**🛠️ Tool Spotlight:**

1. **New social media scheduling platforms** - Several new tools have launched with better analytics and cross-platform posting capabilities.

2. **Video editing AI improvements** - Tools like Runway and Descript are making video creation more accessible to non-technical creators.

3. **Email marketing automation** - Platforms are adding more sophisticated segmentation and personalization features.

**📈 Industry Insights:**

The creator economy continues to evolve rapidly, with new opportunities emerging in niche markets and specialized content areas.

Thanks for reading!
John`,
    status: 'delivered',
    createdAt: new Date('2024-01-13T08:00:00Z'),
    deliveredAt: new Date('2024-01-13T08:00:00Z'),
    reviewTime: 22,
    feedback: 'thumbs_down',
    trends: [
      {
        topic: 'Creator Tools',
        description: 'Increased investment in creator-focused platforms',
        confidence: 65,
        sourceUrl: 'https://example.com'
      }
    ]
  }
]

export default function DraftsPage() {
  const [drafts, setDrafts] = useState<Draft[]>(mockDrafts)
  const [selectedDraft, setSelectedDraft] = useState<Draft | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editedContent, setEditedContent] = useState('')

  const handleEdit = (draft: Draft) => {
    setSelectedDraft(draft)
    setEditedContent(draft.content)
    setIsEditing(true)
  }

  const handleSaveEdit = () => {
    if (selectedDraft) {
      setDrafts(drafts.map(d => 
        d.id === selectedDraft.id 
          ? { ...d, content: editedContent }
          : d
      ))
      setIsEditing(false)
      setSelectedDraft(null)
    }
  }

  const handleFeedback = (draftId: string, feedback: 'thumbs_up' | 'thumbs_down') => {
    setDrafts(drafts.map(d => 
      d.id === draftId 
        ? { ...d, feedback, status: feedback === 'thumbs_up' ? 'accepted' : 'rejected' }
        : d
    ))
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-warning-600" />
      case 'delivered':
        return <Mail className="h-4 w-4 text-primary-600" />
      case 'accepted':
        return <CheckCircle className="h-4 w-4 text-success-600" />
      case 'rejected':
        return <AlertCircle className="h-4 w-4 text-error-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="warning">Pending</Badge>
      case 'delivered':
        return <Badge variant="primary">Delivered</Badge>
      case 'accepted':
        return <Badge variant="success">Accepted</Badge>
      case 'rejected':
        return <Badge variant="error">Rejected</Badge>
      default:
        return <Badge variant="gray">Unknown</Badge>
    }
  }

  const formatDate = (date: Date) => {
    // Use consistent date formatting to avoid hydration mismatch
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const month = months[date.getMonth()]
    const day = date.getDate()
    const hour = date.getHours()
    const minute = date.getMinutes().toString().padStart(2, '0')
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return `${month} ${day}, ${displayHour}:${minute} ${ampm}`
  }

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Newsletter Drafts</h1>
          <p className="mt-2 text-gray-600">
            Review and manage your newsletter drafts.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Mail className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Drafts</p>
                  <p className="text-2xl font-bold text-gray-900">{drafts.length}</p>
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
                  <p className="text-sm font-medium text-gray-600">Accepted</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {drafts.filter(d => d.feedback === 'thumbs_up').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ThumbsDown className="h-8 w-8 text-error-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Rejected</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {drafts.filter(d => d.feedback === 'thumbs_down').length}
                  </p>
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
                  <p className="text-2xl font-bold text-gray-900">
                    {Math.round(drafts.reduce((acc, d) => acc + (d.reviewTime || 0), 0) / drafts.length)}m
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Drafts List */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Drafts</h2>
            {drafts.map((draft) => (
              <Card key={draft.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getStatusIcon(draft.status)}
                        <h3 className="font-medium text-gray-900">{draft.title}</h3>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(draft.deliveredAt || draft.createdAt)}
                        </span>
                        {draft.reviewTime && (
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {draft.reviewTime}m review time
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {draft.content.split('\n')[0]}...
                      </p>
                    </div>
                    <div className="flex flex-col items-end space-y-2 ml-4">
                      {getStatusBadge(draft.status)}
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(draft)}
                        >
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        {draft.status === 'delivered' && !draft.feedback && (
                          <div className="flex space-x-1">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleFeedback(draft.id, 'thumbs_up')}
                              className="text-success-600 hover:text-success-700"
                            >
                              <ThumbsUp className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleFeedback(draft.id, 'thumbs_down')}
                              className="text-error-600 hover:text-error-700"
                            >
                              <ThumbsDown className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Draft Preview/Editor */}
          <div>
            {selectedDraft && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {isEditing ? 'Edit Draft' : 'Draft Preview'}
                    </h3>
                    <div className="flex space-x-2">
                      {isEditing ? (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setIsEditing(false)}
                          >
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            onClick={handleSaveEdit}
                          >
                            Save Changes
                          </Button>
                        </>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(selectedDraft)}
                        >
                          <Edit3 className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {isEditing ? (
                    <div className="space-y-4">
                      <textarea
                        value={editedContent}
                        onChange={(e) => setEditedContent(e.target.value)}
                        className="w-full h-96 p-4 border border-gray-300 rounded-lg font-mono text-sm"
                        placeholder="Edit your newsletter content..."
                      />
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Content</h4>
                        <div className="prose max-w-none">
                          <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
                            {selectedDraft.content}
                          </pre>
                        </div>
                      </div>
                      
                      {selectedDraft.trends.length > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Detected Trends</h4>
                          <div className="space-y-3">
                            {selectedDraft.trends.map((trend, index) => (
                              <div key={index} className="p-3 bg-blue-50 rounded-lg">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h5 className="font-medium text-blue-900">{trend.topic}</h5>
                                    <p className="text-sm text-blue-700 mt-1">{trend.description}</p>
                                  </div>
                                  <Badge variant="primary">{trend.confidence}%</Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex space-x-3 pt-4 border-t border-gray-200">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => window.open('#', '_blank')}
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Copy to Substack
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => window.open('#', '_blank')}
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Copy to Beehiiv
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
