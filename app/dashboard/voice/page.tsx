'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  X, 
  AlertCircle,
  Trash2,
  Download,
  Eye
} from 'lucide-react'

interface NewsletterFile {
  id: string
  name: string
  size: number
  uploadedAt: Date
  status: 'processing' | 'processed' | 'error'
  wordCount?: number
  content?: string
}

// Mock data
const mockFiles: NewsletterFile[] = [
  {
    id: '1',
    name: 'weekly-tech-newsletter-1.txt',
    size: 2456,
    uploadedAt: new Date('2024-01-15T10:30:00Z'),
    status: 'processed',
    wordCount: 487
  },
  {
    id: '2',
    name: 'ai-trends-analysis.md',
    size: 3124,
    uploadedAt: new Date('2024-01-14T15:45:00Z'),
    status: 'processed',
    wordCount: 623
  },
  {
    id: '3',
    name: 'productivity-tips-newsletter.txt',
    size: 1890,
    uploadedAt: new Date('2024-01-13T09:20:00Z'),
    status: 'processed',
    wordCount: 378
  },
  {
    id: '4',
    name: 'creator-economy-update.md',
    size: 4567,
    uploadedAt: new Date('2024-01-12T14:15:00Z'),
    status: 'processing'
  }
]

export default function VoiceTrainingPage() {
  const [files, setFiles] = useState<NewsletterFile[]>(mockFiles)
  const [isUploading, setIsUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleFileUpload = async (uploadedFiles: FileList) => {
    setIsUploading(true)
    
    const newFiles: NewsletterFile[] = Array.from(uploadedFiles).map(file => ({
      id: Date.now().toString() + Math.random(),
      name: file.name,
      size: file.size,
      uploadedAt: new Date(),
      status: 'processing' as const
    }))

    setFiles([...files, ...newFiles])

    // Simulate processing
    setTimeout(() => {
      setFiles(prev => prev.map(f => 
        newFiles.some(nf => nf.id === f.id) 
          ? { ...f, status: 'processed', wordCount: Math.floor(Math.random() * 500) + 200 }
          : f
      ))
      setIsUploading(false)
    }, 3000)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    
    if (e.dataTransfer.files) {
      handleFileUpload(e.dataTransfer.files)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFileUpload(e.target.files)
    }
  }

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (date: Date) => {
    // Use consistent date formatting to avoid hydration mismatch
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const month = months[date.getMonth()]
    const day = date.getDate()
    const year = date.getFullYear()
    const hour = date.getHours()
    const minute = date.getMinutes().toString().padStart(2, '0')
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return `${month} ${day}, ${year} ${displayHour}:${minute} ${ampm}`
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return <div className="animate-spin h-4 w-4 border-2 border-primary-600 border-t-transparent rounded-full" />
      case 'processed':
        return <CheckCircle className="h-4 w-4 text-success-600" />
      case 'error':
        return <AlertCircle className="h-4 w-4 text-error-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'processing':
        return <Badge variant="warning">Processing...</Badge>
      case 'processed':
        return <Badge variant="success">Processed</Badge>
      case 'error':
        return <Badge variant="error">Error</Badge>
      default:
        return <Badge variant="gray">Unknown</Badge>
    }
  }

  const totalWordCount = files
    .filter(f => f.status === 'processed' && f.wordCount)
    .reduce((acc, f) => acc + (f.wordCount || 0), 0)

  const averageWordCount = files.filter(f => f.status === 'processed' && f.wordCount).length > 0
    ? Math.round(totalWordCount / files.filter(f => f.status === 'processed' && f.wordCount).length)
    : 0

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Voice Training</h1>
          <p className="mt-2 text-gray-600">
            Upload your past newsletters to train the AI on your unique writing style and tone.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <FileText className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Files</p>
                  <p className="text-2xl font-bold text-gray-900">{files.length}</p>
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
                  <p className="text-sm font-medium text-gray-600">Processed</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {files.filter(f => f.status === 'processed').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <FileText className="h-8 w-8 text-warning-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Words</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {totalWordCount.toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <FileText className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Length</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {averageWordCount.toLocaleString()} words
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upload Area */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-900">Upload Newsletters</h2>
          </CardHeader>
          <CardContent>
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <div className="space-y-2">
                <h3 className="text-lg font-medium text-gray-900">
                  {dragActive ? 'Drop files here' : 'Upload your newsletters'}
                </h3>
                <p className="text-gray-600">
                  Drag and drop files here, or click to browse
                </p>
                <p className="text-sm text-gray-500">
                  Supports .txt, .md files (up to 10MB each)
                </p>
              </div>
              <input
                type="file"
                multiple
                accept=".txt,.md"
                onChange={handleFileInput}
                className="hidden"
                id="newsletter-upload"
                disabled={isUploading}
              />
              <label
                htmlFor="newsletter-upload"
                className="btn btn-primary btn-md mt-4 cursor-pointer disabled:opacity-50"
              >
                {isUploading ? 'Uploading...' : 'Choose Files'}
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Files List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Uploaded Files</h2>
              {files.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (confirm('Are you sure you want to remove all files?')) {
                      setFiles([])
                    }
                  }}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {files.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p>No files uploaded yet.</p>
                <p className="text-sm">Upload your newsletters to get started.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {getStatusIcon(file.status)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium text-gray-900">{file.name}</h3>
                          {getStatusBadge(file.status)}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <span>{formatFileSize(file.size)}</span>
                          <span>Uploaded {formatDate(file.uploadedAt)}</span>
                          {file.wordCount && (
                            <span>{file.wordCount.toLocaleString()} words</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          // TODO: Implement preview functionality
                          alert('Preview functionality coming soon')
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeFile(file.id)}
                        className="text-error-600 hover:text-error-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tips */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tips for Better Voice Training</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">File Requirements</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Upload 20+ newsletters for best results</li>
                  <li>• Include diverse topics and writing styles</li>
                  <li>• Use .txt or .md format for best processing</li>
                  <li>• Each file should be 200-2000 words</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Privacy & Security</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Files are processed locally and securely</li>
                  <li>• Content is used only for your voice training</li>
                  <li>• All data is automatically deleted after 30 days</li>
                  <li>• No content is shared with other users</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
