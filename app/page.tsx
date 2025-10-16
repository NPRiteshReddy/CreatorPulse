import Link from 'next/link'
import { ArrowRight, Clock, Target, Zap } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-primary-600">CreatorPulse</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/auth/login"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="btn btn-primary btn-md"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Your daily newsletter draft,
              <span className="text-primary-600"> delivered at 8am</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-3xl mx-auto">
              Transform your 2-3 hour daily newsletter workflow into a 20-minute review process. 
              Connect your sources, upload your voice samples, and receive ready-to-edit drafts every morning.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/auth/signup"
                className="btn btn-primary btn-lg"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="#demo"
                className="text-sm font-semibold leading-6 text-gray-900 hover:text-primary-600 transition-colors"
              >
                Watch Demo <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Built for independent creators
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Everything you need to publish consistently without sacrificing quality
            </p>
          </div>
          
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Clock className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Save 2+ Hours Daily</h3>
                  <p className="mt-2 text-gray-600">
                    Cut newsletter drafting time from 3 hours to under 20 minutes with automated research and AI-powered writing.
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Target className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Voice Matching</h3>
                  <p className="mt-2 text-gray-600">
                    Upload your past newsletters to train AI on your unique voice, tone, and editorial style.
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Zap className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Trend Detection</h3>
                  <p className="mt-2 text-gray-600">
                    Automatically surface emerging topics and timely insights from your connected sources.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How it works
            </h2>
          </div>
          
          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                  <span className="text-lg font-semibold text-primary-600">1</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">Connect Sources</h3>
                <p className="mt-2 text-gray-600">
                  Add up to 5 Twitter handles and 5 RSS feeds you follow closely.
                </p>
              </div>
              
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                  <span className="text-lg font-semibold text-primary-600">2</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">Upload Voice Samples</h3>
                <p className="mt-2 text-gray-600">
                  Upload 20+ past newsletters to train the system on your writing style.
                </p>
              </div>
              
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                  <span className="text-lg font-semibold text-primary-600">3</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">Get Daily Drafts</h3>
                <p className="mt-2 text-gray-600">
                  Receive ready-to-edit newsletter drafts in your inbox every morning at 8am.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to reclaim your time?
            </h2>
            <p className="mt-4 text-lg text-primary-100">
              Join independent creators who've cut their newsletter workflow by 85%
            </p>
            <div className="mt-8">
              <Link
                href="/auth/signup"
                className="btn bg-white text-primary-600 hover:bg-gray-100 btn-lg"
              >
                Start Your Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900">CreatorPulse</h3>
            <p className="mt-2 text-gray-600">
              Daily newsletter drafts for independent creators
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
