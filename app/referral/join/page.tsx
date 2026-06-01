'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, CheckCircle, Loader2 } from 'lucide-react'
import ReferralShare from '@/components/ReferralShare'
import { REFERRAL_REWARDS } from '@/lib/data/referral'

export default function ReferralJoinPage() {
  const [step, setStep] = useState<'form' | 'success'>('form')
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  })

  // Generate a mock referral code (in real app, this would come from backend)
  const generateReferralCode = () => {
    return `REF${Date.now().toString(36).toUpperCase()}`
  }

  const [referralCode] = useState(() => generateReferralCode())

  const referralLink = `${typeof window !== 'undefined' ? window.location.origin : ''}/join?ref=${referralCode}`

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsLoading(false)
    setStep('success')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  if (step === 'success') {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Header */}
        <div className="border-b bg-white sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/referral">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Program Info
              </Button>
            </Link>
          </div>
        </div>

        {/* Success Content */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Welcome to the Program!
            </h1>
            <p className="text-lg text-gray-600">
              Your referral account has been activated. Here&apos;s your unique referral code.
            </p>
          </div>

          {/* Referral Code Display */}
          <Card className="p-8 mb-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <p className="text-sm text-gray-600 mb-3">Your Referral Code</p>
            <div className="bg-white rounded-lg p-4 border-2 border-primary/20 mb-6">
              <p className="text-3xl font-mono font-bold text-primary text-center">{referralCode}</p>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Share this code with anyone you want to refer. When they sign up using your code, both of you
              will earn rewards!
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  navigator.clipboard.writeText(referralCode)
                  alert('Code copied!')
                }}
              >
                Copy Code
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  navigator.clipboard.writeText(referralLink)
                  alert('Link copied!')
                }}
              >
                Copy Referral Link
              </Button>
            </div>
          </Card>

          {/* Sharing Component */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-foreground mb-4">Share Your Referral</h2>
            <ReferralShare
              referralCode={referralCode}
              referralLink={referralLink}
              userEmail={formData.email}
            />
          </div>

          {/* Next Steps */}
          <Card className="p-8 bg-blue-50 border-blue-200">
            <h2 className="text-lg font-bold text-foreground mb-4">What&apos;s Next?</h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">1.</span>
                <p className="text-gray-700">Share your referral code or link with friends and family</p>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">2.</span>
                <p className="text-gray-700">
                  They sign up using your code and complete their first property transaction
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">3.</span>
                <p className="text-gray-700">
                  You earn KES {REFERRAL_REWARDS.referrerReward.toLocaleString()} and they get KES{' '}
                  {REFERRAL_REWARDS.refereeReward.toLocaleString()} discount
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">4.</span>
                <p className="text-gray-700">Track all your referrals in your dashboard</p>
              </li>
            </ul>
          </Card>

          {/* Dashboard Link */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href="/referral/dashboard" className="flex-1">
              <Button size="lg" className="w-full bg-primary hover:bg-primary/90">
                Go to Dashboard
              </Button>
            </Link>
            <Link href="/" className="flex-1">
              <Button size="lg" variant="outline" className="w-full">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="border-b bg-white sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/referral">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Program Info
            </Button>
          </Link>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Join the Referral Program</h1>
          <p className="text-lg text-gray-600">
            Fill in your details to get your unique referral code and start earning today.
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Full Name
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="John Mwangi"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full"
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full"
              />
              <p className="text-xs text-gray-500 mt-1">We&apos;ll use this to send you referral updates</p>
            </div>

            {/* Phone Field */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                Phone Number
              </label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+254 7XX XXX XXX"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full"
              />
              <p className="text-xs text-gray-500 mt-1">For WhatsApp sharing (optional)</p>
            </div>

            {/* Terms Agreement */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-700">
                ✓ I agree to the{' '}
                <Link href="/referral" className="text-primary font-semibold hover:underline">
                  referral program terms
                </Link>
              </p>
              <p className="text-sm text-gray-600 mt-2">
                By joining, you can earn KES {REFERRAL_REWARDS.referrerReward.toLocaleString()} per
                successful referral.
              </p>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating Your Code...
                </>
              ) : (
                'Get My Referral Code'
              )}
            </Button>
          </form>
        </Card>

        {/* Info Box */}
        <Card className="p-6 mt-8 bg-green-50 border-green-200">
          <h3 className="font-semibold text-foreground mb-3">🎉 Benefits You&apos;ll Get</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>✓ Unique referral code to share</li>
            <li>✓ Earn KES {REFERRAL_REWARDS.referrerReward.toLocaleString()} per referral</li>
            <li>✓ Easy sharing via WhatsApp, Email & more</li>
            <li>✓ Real-time referral tracking dashboard</li>
            <li>✓ No limits on earnings</li>
          </ul>
        </Card>
      </div>
    </main>
  )
}
