'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Users, Award } from 'lucide-react'

interface ReferralStatsProps {
  totalReferrals: number
  completedReferrals: number
  pendingReferrals: number
  totalEarnings: number
}

export function ReferralStats({
  totalReferrals,
  completedReferrals,
  pendingReferrals,
  totalEarnings,
}: ReferralStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Referrals */}
      <Card className="p-6 hover:shadow-lg transition">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-2">Total Referrals</p>
            <p className="text-3xl font-bold text-foreground">{totalReferrals}</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </Card>

      {/* Completed Referrals */}
      <Card className="p-6 hover:shadow-lg transition">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-2">Completed</p>
            <p className="text-3xl font-bold text-green-600">{completedReferrals}</p>
            <p className="text-xs text-gray-500 mt-1">Earning rewards</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
            <Award className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </Card>

      {/* Pending Referrals */}
      <Card className="p-6 hover:shadow-lg transition">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-2">Pending</p>
            <p className="text-3xl font-bold text-orange-600">{pendingReferrals}</p>
            <p className="text-xs text-gray-500 mt-1">Waiting for signup</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-orange-600" />
          </div>
        </div>
      </Card>

      {/* Total Earnings */}
      <Card className="p-6 hover:shadow-lg transition bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-2">Total Earnings</p>
            <p className="text-3xl font-bold text-primary">KES {totalEarnings.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">Available rewards</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
            <Award className="w-6 h-6 text-primary" />
          </div>
        </div>
      </Card>
    </div>
  )
}
