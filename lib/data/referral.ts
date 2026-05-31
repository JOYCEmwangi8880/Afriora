export interface ReferralReward {
  referrerReward: number
  refereeReward: number
  currency: string
  refereeRewardType: 'discount' | 'credit'
}

export interface ReferralUser {
  id: string
  name: string
  email: string
  referralCode: string
  referralLink: string
  totalReferrals: number
  completedReferrals: number
  pendingReferrals: number
  totalEarnings: number
  joinDate: string
}

export interface ReferralRecord {
  id: string
  referrerId: string
  refereeEmail: string
  referreeName?: string
  status: 'pending' | 'completed' | 'cancelled'
  createdAt: string
  completedAt?: string
}

export const REFERRAL_REWARDS: ReferralReward = {
  referrerReward: 5000,
  refereeReward: 2500,
  currency: 'KES',
  refereeRewardType: 'discount',
}

export const REFERRAL_TERMS = [
  'Anyone can participate in our referral program',
  'Share your unique referral code with friends and family',
  `Earn KES ${REFERRAL_REWARDS.referrerReward.toLocaleString()} for every successful referral`,
  `New referrals receive KES ${REFERRAL_REWARDS.refereeReward.toLocaleString()} discount on their first service`,
  'Referral is considered complete once the referee completes their first property transaction',
  'Referrers can earn unlimited rewards',
  'Rewards are credited to your account within 7 days of referral completion',
  'This program can be modified or terminated at any time',
  'No commission is paid on referrer\'s own transactions',
]
