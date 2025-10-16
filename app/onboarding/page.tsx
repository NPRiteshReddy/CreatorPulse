'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Badge } from '@/components/ui/Badge'
import { 
  Twitter, 
  Rss, 
  Upload, 
  Check, 
  Plus, 
  X,
  Clock,
  Mail,
  ArrowRight,
  ArrowLeft
} from 'lucide-react'

interface Source {
  id: string
  type: 'twitter' | 'rss'
  value: string
  name: string
}

const onboardingSteps = [
  {
    id: 'sources',
    title: 'Connect Your Sources',
    description: 'Add Twitter handles and RSS feeds you follow closely',
    component: 'SourceSetup'
  },
  {
    id: 'voice',
    title: 'Upload Voice Samples',
    description: 'Upload your past newsletters to train the AI on your writing style',
    component: 'VoiceTraining'
  },
  {
    id: 'delivery',
    title: 'Set Delivery Preferences',
    description: 'Choose when and how you want to receive your drafts',
    component: 'DeliverySettings'
  }
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [sources, setSources] = useState<Source[]>([])
  const [uploadedNewsletters, setUploadedNewsletters] = useState<File[]>([])
  const [deliverySettings, setDeliverySettings] = useState({
    time: '08:00',
    timezone: 'America/New_York',
    email: '',
    frequency: 'daily' as 'daily' | 'weekly'
  })
  const [isLoading, setIsLoading] = useState(false)

  const addSource = (type: 'twitter' | 'rss', value: string, name: string) => {
    if (sources.length >= 10) return // Max 10 sources
    
    const newSource: Source = {
      id: Date.now().toString(),
      type,
      value,
      name
    }
    setSources([...sources, newSource])
  }

  const removeSource = (id: string) => {
    setSources(sources.filter(s => s.id !== id))
  }

  const handleNewsletterUpload = (files: FileList | null) => {
    if (!files) return
    
    const newFiles = Array.from(files).filter(file => 
      file.type === 'text/plain' || 
      file.type === 'text/markdown' ||
      file.name.endsWith('.txt') ||
      file.name.endsWith('.md')
    )
    
    setUploadedNewsletters([...uploadedNewsletters, ...newFiles])
  }

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleComplete()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = async () => {
    setIsLoading(true)
    // TODO: Implement onboarding completion logic
    console.log('Onboarding completed:', {
      sources,
      newsletters: uploadedNewsletters.length,
      deliverySettings
    })
    
    // Simulate API call
    setTimeout(() => {
      router.push('/dashboard')
    }, 2000)
  }

  const renderSourceSetup = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Connect Your Sources
        </h3>
        <p className="text-gray-600">
          Add up to 5 Twitter handles and 5 RSS feeds you follow closely
        </p>
      </div>

      {/* Twitter Sources */}
      <div>
        <h4 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
          <Twitter className="h-5 w-5 mr-2 text-blue-400" />
          Twitter Handles
        </h4>
        <div className="space-y-3">
          {sources.filter(s => s.type === 'twitter').map(source => (
            <div key={source.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center">
                <Twitter className="h-4 w-4 text-blue-400 mr-2" />
                <span className="font-medium">{source.value}</span>
                <span className="text-gray-500 ml-2">({source.name})</span>
              </div>
              <button
                onClick={() => removeSource(source.id)}
                className="text-gray-400 hover:text-red-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
          {sources.filter(s => s.type === 'twitter').length < 5 && (
            <SourceInputForm
              type="twitter"
              placeholder="@username"
              onSubmit={(value, name) => addSource('twitter', value, name)}
            />
          )}
        </div>
      </div>

      {/* RSS Sources */}
      <div>
        <h4 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
          <Rss className="h-5 w-5 mr-2 text-orange-400" />
          RSS Feeds
        </h4>
        <div className="space-y-3">
          {sources.filter(s => s.type === 'rss').map(source => (
            <div key={source.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center">
                <Rss className="h-4 w-4 text-orange-400 mr-2" />
                <span className="font-medium">{source.name}</span>
                <span className="text-gray-500 ml-2 text-sm">({source.value})</span>
              </div>
              <button
                onClick={() => removeSource(source.id)}
                className="text-gray-400 hover:text-red-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
          {sources.filter(s => s.type === 'rss').length < 5 && (
            <SourceInputForm
              type="rss"
              placeholder="https://example.com/rss"
              onSubmit={(value, name) => addSource('rss', value, name)}
            />
          )}
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Tip:</strong> Add sources you regularly read and reference in your newsletters. 
          The AI will use these to curate relevant content and detect trends.
        </p>
      </div>
    </div>
  )

  const renderVoiceTraining = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Upload Voice Samples
        </h3>
        <p className="text-gray-600">
          Upload 20+ past newsletters to train the AI on your writing style
        </p>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <div className="space-y-2">
          <h4 className="text-lg font-medium text-gray-900">Upload Newsletters</h4>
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
          onChange={(e) => handleNewsletterUpload(e.target.files)}
          className="hidden"
          id="newsletter-upload"
        />
        <label
          htmlFor="newsletter-upload"
          className="btn btn-outline btn-md mt-4 cursor-pointer"
        >
          Choose Files
        </label>
      </div>

      {uploadedNewsletters.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Uploaded Files ({uploadedNewsletters.length})</h4>
          <div className="space-y-2">
            {uploadedNewsletters.map((file, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  <span className="font-medium">{file.name}</span>
                  <span className="text-gray-500 ml-2 text-sm">
                    ({(file.size / 1024 / 1024).toFixed(1)} MB)
                  </span>
                </div>
                <button
                  onClick={() => setUploadedNewsletters(uploadedNewsletters.filter((_, i) => i !== index))}
                  className="text-gray-400 hover:text-red-500"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-green-50 p-4 rounded-lg">
        <p className="text-sm text-green-800">
          <strong>Privacy:</strong> Your newsletters are processed locally and stored securely. 
          They're used only to train your personal AI assistant and are deleted after 30 days.
        </p>
      </div>
    </div>
  )

  const renderDeliverySettings = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Delivery Preferences
        </h3>
        <p className="text-gray-600">
          Choose when and how you want to receive your newsletter drafts
        </p>
      </div>

      <div className="space-y-4">
        <Input
          label="Delivery Email"
          type="email"
          value={deliverySettings.email}
          onChange={(e) => setDeliverySettings({...deliverySettings, email: e.target.value})}
          placeholder="your-email@example.com"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Delivery Time
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="time"
                value={deliverySettings.time}
                onChange={(e) => setDeliverySettings({...deliverySettings, time: e.target.value})}
                className="input pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Timezone
            </label>
            <select
              value={deliverySettings.timezone}
              onChange={(e) => setDeliverySettings({...deliverySettings, timezone: e.target.value})}
              className="input"
            >
              <option value="America/New_York">Eastern Time</option>
              <option value="America/Chicago">Central Time</option>
              <option value="America/Denver">Mountain Time</option>
              <option value="America/Los_Angeles">Pacific Time</option>
              <option value="Europe/London">London</option>
              <option value="Asia/Kolkata">India Standard Time</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Frequency
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="frequency"
                value="daily"
                checked={deliverySettings.frequency === 'daily'}
                onChange={(e) => setDeliverySettings({...deliverySettings, frequency: e.target.value as 'daily' | 'weekly'})}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
              />
              <span className="ml-2 text-sm text-gray-700">Daily (Monday - Friday)</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="frequency"
                value="weekly"
                checked={deliverySettings.frequency === 'weekly'}
                onChange={(e) => setDeliverySettings({...deliverySettings, frequency: e.target.value as 'daily' | 'weekly'})}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
              />
              <span className="ml-2 text-sm text-gray-700">Weekly (Mondays)</span>
            </label>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Your first newsletter draft will be delivered tomorrow at the scheduled time. 
          You can change these settings anytime from your dashboard.
        </p>
      </div>
    </div>
  )

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return sources.length >= 2 // At least 2 sources
      case 1:
        return uploadedNewsletters.length >= 3 // At least 3 newsletters
      case 2:
        return deliverySettings.email && deliverySettings.time
      default:
        return true
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">CreatorPulse</h1>
              <p className="text-gray-600">Let's set up your account</p>
            </div>
            <Badge variant="primary">
              Step {currentStep + 1} of {onboardingSteps.length}
            </Badge>
          </div>
          <div className="mt-4">
            <ProgressBar current={currentStep + 1} total={onboardingSteps.length} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">
                {onboardingSteps[currentStep].title}
              </h2>
              <p className="mt-2 text-gray-600">
                {onboardingSteps[currentStep].description}
              </p>
            </div>
          </CardHeader>
          <CardContent>
            {currentStep === 0 && renderSourceSetup()}
            {currentStep === 1 && renderVoiceTraining()}
            {currentStep === 2 && renderDeliverySettings()}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              
              <Button
                onClick={handleNext}
                disabled={!canProceed() || isLoading}
              >
                {isLoading ? 'Setting up...' : currentStep === onboardingSteps.length - 1 ? 'Complete Setup' : 'Next'}
                {!isLoading && <ArrowRight className="h-4 w-4 ml-2" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Helper component for source input
function SourceInputForm({ 
  type, 
  placeholder, 
  onSubmit 
}: { 
  type: 'twitter' | 'rss'
  placeholder: string
  onSubmit: (value: string, name: string) => void 
}) {
  const [value, setValue] = useState('')
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (value.trim() && name.trim()) {
      onSubmit(value.trim(), name.trim())
      setValue('')
      setName('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1"
      />
      <Input
        placeholder="Display name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1"
      />
      <Button type="submit" size="sm">
        <Plus className="h-4 w-4" />
      </Button>
    </form>
  )
}
