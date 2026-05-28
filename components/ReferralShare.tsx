'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Copy, Check, Share2, MessageCircle, Mail } from 'lucide-react'

interface ReferralShareProps {
  referralCode: string
  referralLink: string
  userEmail: string
}

export function ReferralShare({ referralCode, referralLink, userEmail }: ReferralShareProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShareWhatsApp = () => {
    const message = `Join Afriora Homes and get KES 2,500 discount! Use my referral code: ${referralCode} or click: ${referralLink}`
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handleShareEmail = () => {
    const subject = 'Join Afriora Homes - Referral Bonus!'
    const body = `Hi,\n\nI'm inviting you to join Afriora Homes and get KES 2,500 discount on your first service!\n\nMy referral code: ${referralCode}\n\nOr click this link: ${referralLink}\n\nHope to see you there!\n\nBest regards`
    const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl
  }

  return (
    <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10">
      <h3 className="text-2xl font-bold text-foreground mb-6">Share Your Referral</h3>

      {/* Referral Code Display */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-foreground mb-3">Your Referral Code</label>
        <div className="flex gap-2">
          <Input
            value={referralCode}
            readOnly
            className="bg-white border-2 border-primary font-mono text-lg font-bold"
          />
          <Button
            onClick={handleCopy}
            className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2 px-6"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Share Buttons */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-foreground mb-4">Share via:</p>

        <Button
          onClick={handleShareWhatsApp}
          className="w-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-5 h-5" />
          Share on WhatsApp
        </Button>

        <Button
          onClick={handleShareEmail}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2"
        >
          <Mail className="w-5 h-5" />
          Share via Email
        </Button>

        <Button
          onClick={handleCopy}
          className="w-full bg-gray-600 hover:bg-gray-700 text-white flex items-center justify-center gap-2"
        >
          <Share2 className="w-5 h-5" />
          Copy Link to Share
        </Button>
      </div>

      {/* Info Box */}
      <div className="mt-8 p-4 bg-primary/10 rounded-lg border border-primary/20">
        <p className="text-sm text-foreground">
          <strong>How it works:</strong> Share your code with friends. When they sign up and make their first property transaction, you both earn rewards!
        </p>
      </div>
    </Card>
  )
}

export default ReferralShare
