'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Users,
  TrendingUp,
  Calendar,
  Eye,
  Copy,
  Check,
  MessageCircle,
  Mail,
  Share2,
} from 'lucide-react'
import ReferralShare from '@/components/ReferralShare'
import { ReferralStats } from '@/components/ReferralStats'
import { REFERRAL_REWARDS } from '@/lib/data/referral'

// Mock data - in real app, this would come from database
const mockUserData = {
  name: 'John Mwangi',
  email: 'john@example.com',
  joinDate: '2024-05-20',
  referralCode: 'REFAB1234CD',
}

const mockReferrals = [
  {
    id: 1,
    referreeName: 'Sarah Kipchoge',
    referreeEmail: 'sarah@example.com',
    status: 'completed' as const,
    createdAt: '2024-05-22',
    completedAt: '2024-05-25',
    earnedAmount: 5000,
  },
  {
    id: 2,
    referreeName: 'Michael Omondi',
    referreeEmail: 'michael@example.com',
    status: 'completed' as const,
    createdAt: '2024-05-23',
    completedAt: '2024-05-26',
    earnedAmount: 5000,
  },
  {
    id: 3,
    referreeName: 'Grace Nyambura',
    referreeEmail: 'grace@example.com',
    status: 'pending' as const,
    createdAt: '2024-05-27',
    completedAt: null,
    earnedAmount: 0,
  },
]

const mockLeaderboard = [
  { rank: 1, name: 'James Kariuki', referrals: 24, earnings: 120000 },
  { rank: 2, name: 'Patricia Mwangi', referrals: 18, earnings: 90000 },
  { rank: 3, name: 'David Kipchoge', referrals: 15, earnings: 75000 },
  { rank: 4, name: 'John Mwangi', referrals: 2, earnings: 10000 },
  { rank: 5, name: 'Monica Njeri', referrals: 9, earnings: 45000 },
]

export default function ReferralDashboard() {
  const [copied, setCopied] = useState(false)
  const [expandedReferral, setExpandedReferral] = useState<number | null>(null)

  const referralLink = `${typeof window !== 'undefined' ? window.location.origin : ''}/join?ref=${mockUserData.referralCode}`

  const completedReferrals = mockReferrals.filter((r) => r.status === 'completed').length
  const pendingReferrals = mockReferrals.filter((r) => r.status === 'pending').length
  const totalEarnings = mockReferrals
    .filter((r) => r.status === 'completed')
    .reduce((sum, r) => sum + r.earnedAmount, 0)

  const handleCopyCode = () => {
    navigator.clipboard.writeText(mockUserData.referralCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/referral">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Welcome, {mockUserData.name}!
          </h1>
          <p className="text-gray-600">
            Here&apos;s an overview of your referral activity and earnings.
          </p>
        </div>

        {/* Stats Grid */}
        <ReferralStats
          totalReferrals={mockReferrals.length}
          completedReferrals={completedReferrals}
          pendingReferrals={pendingReferrals}
          totalEarnings={totalEarnings}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Referral Code & Sharing */}
          <div className="lg:col-span-2 space-y-8">
            {/* Referral Code Card */}
            <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <h2 className="text-2xl font-bold text-foreground mb-6">Your Referral Code</h2>

              <div className="bg-white rounded-lg p-6 border-2 border-primary/20 mb-6">
                <p className="text-sm text-gray-600 mb-2">Unique Referral Code</p>
                <div className="flex items-center justify-between">
                  <p className="text-3xl font-mono font-bold text-primary">{mockUserData.referralCode}</p>
                  <button
                    onClick={handleCopyCode}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                    title="Copy code"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-green-600" />
                    ) : (
                      <Copy className="w-5 h-5 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <p className="text-sm font-medium text-gray-700">Share your code with:</p>
                <div className="flex gap-2">
                  <Badge variant="outline" className="bg-blue-50">
                    Friends & Family
                  </Badge>
                  <Badge variant="outline" className="bg-green-50">
                    Social Media
                  </Badge>
                  <Badge variant="outline" className="bg-orange-50">
                    Colleagues
                  </Badge>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-6 p-4 bg-white rounded-lg">
                ✓ Share your code and earn KES {REFERRAL_REWARDS.referrerReward.toLocaleString()} for each
                successful referral<br />✓ Your referrals get KES {REFERRAL_REWARDS.refereeReward.toLocaleString()}{' '}
                discount<br />✓ No limits on earnings
              </p>
            </Card>

            {/* Sharing Component */}
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">Quick Share</h3>
              <ReferralShare
                referralCode={mockUserData.referralCode}
                referralLink={referralLink}
                userEmail={mockUserData.email}
              />
            </div>

            {/* Referrals History */}
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">Your Referrals</h3>

              <div className="space-y-3">
                {mockReferrals.length === 0 ? (
                  <Card className="p-8 text-center">
                    <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">No referrals yet. Start sharing your code!</p>
                  </Card>
                ) : (
                  mockReferrals.map((referral) => (
                    <Card
                      key={referral.id}
                      className="p-4 hover:shadow-md transition cursor-pointer"
                      onClick={() =>
                        setExpandedReferral(expandedReferral === referral.id ? null : referral.id)
                      }
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center flex-shrink-0">
                              <Users className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-foreground">{referral.referreeName}</p>
                              <p className="text-sm text-gray-500">{referral.referreeEmail}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right mr-4">
                            {referral.status === 'completed' ? (
                              <>
                                <p className="text-sm font-semibold text-green-600">
                                  +KES {referral.earnedAmount.toLocaleString()}
                                </p>
                                <Badge className="bg-green-100 text-green-800 text-xs">Completed</Badge>
                              </>
                            ) : (
                              <>
                                <p className="text-sm font-semibold text-orange-600">Pending</p>
                                <Badge variant="outline" className="text-orange-700 text-xs border-orange-200">
                                  Awaiting Signup
                                </Badge>
                              </>
                            )}
                          </div>

                          <Eye className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>

                      {/* Expanded Details */}
                      {expandedReferral === referral.id && (
                        <div className="mt-4 pt-4 border-t space-y-2">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-gray-600">Referred Date</p>
                              <p className="font-medium text-foreground">{referral.createdAt}</p>
                            </div>
                            {referral.completedAt && (
                              <div>
                                <p className="text-gray-600">Completed Date</p>
                                <p className="font-medium text-foreground">{referral.completedAt}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </Card>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Leaderboard & Stats */}
          <div className="space-y-8">
            {/* Leaderboard */}
            <Card className="p-6 bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-orange-600" />
                <h3 className="text-lg font-bold text-foreground">Top Referrers</h3>
              </div>

              <div className="space-y-3">
                {mockLeaderboard.map((person) => (
                  <div
                    key={person.rank}
                    className={`p-3 rounded-lg flex items-center justify-between ${
                      person.rank === 4
                        ? 'bg-primary/10 border border-primary/30'
                        : 'bg-white/50 hover:bg-white/70'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-gray-500 min-w-6"># {person.rank}</span>
                      <div>
                        <p className={`font-semibold text-sm ${person.rank === 4 ? 'text-primary' : ''}`}>
                          {person.name}
                        </p>
                        <p className="text-xs text-gray-600">{person.referrals} referrals</p>
                      </div>
                    </div>
                    <p className="font-bold text-sm text-green-600">
                      KES {(person.earnings / 1000).toFixed(0)}K
                    </p>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="w-full mt-4" size="sm">
                View Full Leaderboard
              </Button>
            </Card>

            {/* Quick Tips */}
            <Card className="p-6 bg-blue-50 border-blue-200">
              <h4 className="font-bold text-foreground mb-4">💡 Tips to Earn More</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span>Share on WhatsApp with frequent contacts</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>Post on social media regularly</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>Email your contacts your code</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <span>Tell friends about the discount</span>
                </li>
              </ul>
            </Card>

            {/* Contact Support */}
            <Card className="p-6 border-dashed">
              <h4 className="font-bold text-foreground mb-3">Need Help?</h4>
              <p className="text-sm text-gray-600 mb-4">
                Have questions about the referral program? We&apos;re here to help!
              </p>
              <Button variant="outline" className="w-full" size="sm">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact Support
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
