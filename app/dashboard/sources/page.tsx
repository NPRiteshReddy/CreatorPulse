'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { 
  Twitter, 
  Rss, 
  Plus, 
  X, 
  CheckCircle, 
  AlertCircle,
  ExternalLink,
  RefreshCw
} from 'lucide-react'

interface Source {
  id: string
  type: 'twitter' | 'rss'
  value: string
  name: string
  isActive: boolean
  lastChecked?: Date
  status: 'active' | 'error' | 'pending'
}

// Mock data
const mockSources: Source[] = [
  {
    id: '1',
    type: 'twitter',
    value: '@techcrunch',
    name: 'TechCrunch',
    isActive: true,
    lastChecked: new Date('2024-01-15T08:00:00Z'),
    status: 'active'
  },
  {
    id: '2',
    type: 'twitter',
    value: '@verge',
    name: 'The Verge',
    isActive: true,
    lastChecked: new Date('2024-01-15T08:00:00Z'),
    status: 'active'
  },
  {
    id: '3',
    type: 'rss',
    value: 'https://feeds.feedburner.com/oreilly/radar',
    name: 'O\'Reilly Radar',
    isActive: true,
    lastChecked: new Date('2024-01-15T08:00:00Z'),
    status: 'active'
  },
  {
    id: '4',
    type: 'rss',
    value: 'https://blog.cleancoder.com/atom.xml',
    name: 'Clean Coder Blog',
    isActive: true,
    lastChecked: new Date('2024-01-15T08:00:00Z'),
    status: 'active'
  }
]

export default function SourcesPage() {
  const [sources, setSources] = useState<Source[]>(mockSources)
  const [isAddingSource, setIsAddingSource] = useState(false)
  const [newSource, setNewSource] = useState({
    type: 'twitter' as 'twitter' | 'rss',
    value: '',
    name: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const addSource = () => {
    const newErrors: Record<string, string> = {}
    
    if (!newSource.value.trim()) {
      newErrors.value = 'Source URL/handle is required'
    }
    if (!newSource.name.trim()) {
      newErrors.name = 'Display name is required'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const source: Source = {
      id: Date.now().toString(),
      type: newSource.type,
      value: newSource.value.trim(),
      name: newSource.name.trim(),
      isActive: true,
      status: 'pending',
      lastChecked: new Date()
    }

    setSources([...sources, source])
    setNewSource({ type: 'twitter', value: '', name: '' })
    setIsAddingSource(false)
    setErrors({})
  }

  const removeSource = (id: string) => {
    setSources(sources.filter(s => s.id !== id))
  }

  const toggleSource = (id: string) => {
    setSources(sources.map(s => 
      s.id === id ? { ...s, isActive: !s.isActive } : s
    ))
  }

  const refreshSource = (id: string) => {
    setSources(sources.map(s => 
      s.id === id ? { ...s, lastChecked: new Date(), status: 'pending' } : s
    ))
    
    // Simulate refresh
    setTimeout(() => {
      setSources(sources.map(s => 
        s.id === id ? { ...s, status: 'active' } : s
      ))
    }, 2000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-success-600" />
      case 'error':
        return <AlertCircle className="h-4 w-4 text-error-600" />
      case 'pending':
        return <RefreshCw className="h-4 w-4 text-warning-600 animate-spin" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Active</Badge>
      case 'error':
        return <Badge variant="error">Error</Badge>
      case 'pending':
        return <Badge variant="warning">Checking...</Badge>
      default:
        return <Badge variant="gray">Unknown</Badge>
    }
  }

  const formatLastChecked = (date?: Date) => {
    if (!date) return 'Never'
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`
    // Use consistent date formatting to avoid hydration mismatch
    const day = date.getDate().toString().padStart(2, '0')
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Source Management</h1>
          <p className="mt-2 text-gray-600">
            Manage your Twitter handles and RSS feeds for content curation.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Twitter className="h-8 w-8 text-blue-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Twitter Sources</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {sources.filter(s => s.type === 'twitter').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Rss className="h-8 w-8 text-orange-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">RSS Feeds</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {sources.filter(s => s.type === 'rss').length}
                  </p>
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
                  <p className="text-sm font-medium text-gray-600">Active Sources</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {sources.filter(s => s.isActive && s.status === 'active').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-8 w-8 text-error-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Issues</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {sources.filter(s => s.status === 'error').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Source Section */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Add New Source</h2>
              <Button
                onClick={() => setIsAddingSource(!isAddingSource)}
                variant={isAddingSource ? 'outline' : 'primary'}
              >
                {isAddingSource ? 'Cancel' : 'Add Source'}
              </Button>
            </div>
          </CardHeader>
          {isAddingSource && (
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Source Type
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="type"
                        value="twitter"
                        checked={newSource.type === 'twitter'}
                        onChange={(e) => setNewSource({...newSource, type: e.target.value as 'twitter'})}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                      />
                      <span className="ml-2 text-sm text-gray-700">Twitter Handle</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="type"
                        value="rss"
                        checked={newSource.type === 'rss'}
                        onChange={(e) => setNewSource({...newSource, type: e.target.value as 'rss'})}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                      />
                      <span className="ml-2 text-sm text-gray-700">RSS Feed</span>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label={newSource.type === 'twitter' ? 'Twitter Handle' : 'RSS URL'}
                    placeholder={newSource.type === 'twitter' ? '@username' : 'https://example.com/rss'}
                    value={newSource.value}
                    onChange={(e) => setNewSource({...newSource, value: e.target.value})}
                    error={errors.value}
                  />
                  <Input
                    label="Display Name"
                    placeholder="Enter a display name"
                    value={newSource.name}
                    onChange={(e) => setNewSource({...newSource, name: e.target.value})}
                    error={errors.name}
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsAddingSource(false)
                      setNewSource({ type: 'twitter', value: '', name: '' })
                      setErrors({})
                    }}
                  >
                    Cancel
                  </Button>
                  <Button onClick={addSource}>
                    Add Source
                  </Button>
                </div>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Sources List */}
        <div className="space-y-6">
          {/* Twitter Sources */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Twitter className="h-5 w-5 mr-2 text-blue-400" />
                Twitter Sources ({sources.filter(s => s.type === 'twitter').length})
              </h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sources.filter(s => s.type === 'twitter').map((source) => (
                  <div key={source.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {getStatusIcon(source.status)}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium text-gray-900">{source.value}</h3>
                          <span className="text-gray-500">({source.name})</span>
                        </div>
                        <p className="text-sm text-gray-500">
                          Last checked: {formatLastChecked(source.lastChecked)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {getStatusBadge(source.status)}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => refreshSource(source.id)}
                          className="p-1 text-gray-400 hover:text-gray-600"
                          title="Refresh source"
                        >
                          <RefreshCw className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => toggleSource(source.id)}
                          className={`px-3 py-1 text-sm rounded-full ${
                            source.isActive
                              ? 'bg-success-100 text-success-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {source.isActive ? 'Active' : 'Inactive'}
                        </button>
                        <button
                          onClick={() => removeSource(source.id)}
                          className="p-1 text-gray-400 hover:text-red-500"
                          title="Remove source"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {sources.filter(s => s.type === 'twitter').length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No Twitter sources added yet. Add your first source above.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* RSS Sources */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Rss className="h-5 w-5 mr-2 text-orange-400" />
                RSS Feeds ({sources.filter(s => s.type === 'rss').length})
              </h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sources.filter(s => s.type === 'rss').map((source) => (
                  <div key={source.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {getStatusIcon(source.status)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium text-gray-900">{source.name}</h3>
                          <button
                            onClick={() => window.open(source.value, '_blank')}
                            className="text-gray-400 hover:text-gray-600"
                            title="Open feed URL"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-sm text-gray-500 truncate max-w-md">
                          {source.value}
                        </p>
                        <p className="text-sm text-gray-500">
                          Last checked: {formatLastChecked(source.lastChecked)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {getStatusBadge(source.status)}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => refreshSource(source.id)}
                          className="p-1 text-gray-400 hover:text-gray-600"
                          title="Refresh source"
                        >
                          <RefreshCw className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => toggleSource(source.id)}
                          className={`px-3 py-1 text-sm rounded-full ${
                            source.isActive
                              ? 'bg-success-100 text-success-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {source.isActive ? 'Active' : 'Inactive'}
                        </button>
                        <button
                          onClick={() => removeSource(source.id)}
                          className="p-1 text-gray-400 hover:text-red-500"
                          title="Remove source"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {sources.filter(s => s.type === 'rss').length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No RSS feeds added yet. Add your first feed above.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tips */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tips for Better Results</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Twitter Sources</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Add handles without the @ symbol</li>
                  <li>• Focus on accounts you regularly reference</li>
                  <li>• Include both news sources and thought leaders</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">RSS Feeds</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Use full RSS/Atom feed URLs</li>
                  <li>• Test feeds before adding to ensure they work</li>
                  <li>• Mix different types of content sources</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
