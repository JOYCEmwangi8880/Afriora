'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Users,
  Zap,
  Coins,
  Award,
  ArrowRight,
  Check,
  MessageCircle,
  Share2,
  BarChart3,
  FileText,
} from 'lucide-react'
import { REFERRAL_REWARDS, REFERRAL_TERMS } from '@/lib/data/referral'

export default function ReferralPage() {
  const [joined, setJoined] = useState(false)

  const howItWorks = [
    {
      step: 1,
      title: 'Share Your Code',
      description: 'Get your unique referral code and share it with friends, family, or colleagues.',
      icon: Share2,
    },
    {
      step: 2,
      title: 'They Sign Up',
      description: 'Your referrals use your code when creating an account or signing up for our services.',
      icon: Users,
    },
    {
      step: 3,
      title: 'Rewards Activated',
      description: 'Once they complete their first property transaction, both of you earn rewards!',
      icon: Zap,
    },
    {
      step: 4,
      title: 'Repeat & Earn',
      description: 'Keep sharing and earning unlimited rewards. No cap on how much you can earn.',
      icon: Coins,
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 inline-block">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
              Earn Extra Income
            </Badge>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Share Afriora Homes & Earn Rewards
          </h1>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join our referral program and earn KES {REFERRAL_REWARDS.referrerReward.toLocaleString()} for
            every successful referral. Your friends get a discount too!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/referral/join">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                Get Your Referral Code
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/referral/dashboard">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                View Dashboard
                <BarChart3 className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">Four simple steps to start earning</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="relative">
                  {/* Connection line */}
                  {idx < howItWorks.length - 1 && (
                    <div className="hidden lg:block absolute top-20 -right-4 w-8 h-0.5 bg-primary/30" />
                  )}

                  <Card className="p-6 text-center hover:shadow-lg transition h-full">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>

                    <div className="mb-2 inline-block">
                      <Badge variant="outline" className="bg-primary/5">
                        Step {item.step}
                      </Badge>
                    </div>

                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Rewards Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Earn Real Money</h2>
            <p className="text-lg text-gray-600">
              Here&apos;s what you and your referrals can earn
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Referrer Reward */}
            <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-lg bg-primary/20">
                <Award className="w-7 h-7 text-primary" />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-2">For You (Referrer)</h3>
              <p className="text-gray-600 mb-6">Earn cash for every successful referral</p>

              <div className="bg-white rounded-lg p-6 mb-4">
                <p className="text-sm text-gray-600 mb-1">Reward per referral</p>
                <p className="text-4xl font-bold text-primary">
                  KES {REFERRAL_REWARDS.referrerReward.toLocaleString()}
                </p>
              </div>

              <p className="text-sm text-gray-600">
                ✓ No limit on earnings<br />
                ✓ Rewards paid after completion<br />
                ✓ Track all referrals in dashboard
              </p>
            </Card>

            {/* Referee Reward */}
            <Card className="p-8 bg-gradient-to-br from-green-100/30 to-green-50/30 border-green-200">
              <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-lg bg-green-100">
                <Coins className="w-7 h-7 text-green-600" />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-2">For Them (Referee)</h3>
              <p className="text-gray-600 mb-6">Your friends get a special discount</p>

              <div className="bg-white rounded-lg p-6 mb-4">
                <p className="text-sm text-gray-600 mb-1">Sign-up discount</p>
                <p className="text-4xl font-bold text-green-600">
                  KES {REFERRAL_REWARDS.refereeReward.toLocaleString()}
                </p>
              </div>

              <p className="text-sm text-gray-600">
                ✓ Automatic discount on first transaction<br />
                ✓ No code needed - just use your link<br />
                ✓ They can also refer others
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Why Join Our Referral Program?
          </h2>

          <div className="space-y-4">
            {[
              'Unlimited earning potential - no cap on referrals',
              'Easy sharing via WhatsApp, Email, or direct link',
              'Real-time tracking dashboard to monitor referrals',
              'Fast reward payout after completion',
              'Both you and your friends get rewarded',
              'Transparent terms and conditions',
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-lg text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <FileText className="w-8 h-8 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Program Terms</h2>
          </div>

          <Card className="p-8">
            <ul className="space-y-3">
              {REFERRAL_TERMS.map((term, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="text-primary font-semibold flex-shrink-0">{idx + 1}.</span>
                  <p className="text-gray-700">{term}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Earning?</h2>
          <p className="text-lg mb-8 text-white/90">
            Join thousands of people earning with Afriora Homes today
          </p>

          <Link href="/referral/join">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              Get Your Referral Code Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: 'Is there a limit to how many people I can refer?',
                a: 'No! You can refer unlimited people and earn unlimited rewards. Keep sharing and keep earning.',
              },
              {
                q: 'When do I get paid?',
                a: 'Referral rewards are paid within 7 business days after your referral completes their first property transaction.',
              },
              {
                q: 'Can anyone participate in the program?',
                a: 'Yes! Anyone can be a referrer and anyone can be referred. There are no restrictions.',
              },
              {
                q: 'Do my referrals need to make a purchase?',
                a: 'Rewards are activated once your referral completes their first property transaction through Afriora Homes.',
              },
              {
                q: 'Can I share my referral code anywhere?',
                a: 'Yes! Share your code on social media, email, WhatsApp, or anywhere else. Just use the sharing tools in your dashboard.',
              },
              {
                q: 'What if someone signs up without using my code?',
                a: 'We can manually link referrals for up to 30 days. Contact support with their email and your referral code.',
              },
            ].map((faq, idx) => (
              <Card key={idx} className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3 flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  {faq.q}
                </h3>
                <p className="text-gray-700 ml-8">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
