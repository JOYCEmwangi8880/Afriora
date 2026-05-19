'use client'

import { useParams } from 'next/navigation'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getMarketDataById } from '@/lib/data/market-data'
import { TrendingUp, MapPin, Home, DollarSign, Users } from 'lucide-react'
import Link from 'next/link'

export default function MarketReportDetail() {
  const params = useParams()
  const marketId = params.id as string
  const market = getMarketDataById(marketId)

  if (!market) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Market Report Not Found</h1>
            <Link href="/market-report">
              <Button>Back to Market Reports</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white px-6 py-16 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4">
            <Link href="/market-report" className="text-white/80 hover:text-white">
              ← Back to Market Reports
            </Link>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{market.name}</h1>
          <p className="text-xl text-white/90">{market.description}</p>
        </div>
      </section>

      {/* Key Stats */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-6 mb-12">
            <Card className="p-6 text-center">
              <DollarSign className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="text-foreground/70 text-sm mb-2">Average Price</p>
              <p className="text-2xl font-bold text-foreground">{market.averagePrice}</p>
              <p className="text-xs text-foreground/60 mt-2">{market.pricePerSqm}/sqm</p>
            </Card>

            <Card className="p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <p className="text-foreground/70 text-sm mb-2">Total Properties</p>
              <p className="text-2xl font-bold text-foreground">{market.totalProperties}</p>
            </Card>

            <Card className="p-6 text-center">
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <p className="text-foreground/70 text-sm mb-2">Price Change</p>
              <p className="text-2xl font-bold text-green-600">{market.priceChange}</p>
            </Card>

            <Card className="p-6 text-center">
              <MapPin className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <p className="text-foreground/70 text-sm mb-2">Active Listings</p>
              <p className="text-2xl font-bold text-foreground">{market.activeListings}</p>
            </Card>

            <Card className="p-6 text-center">
              <Users className="w-8 h-8 text-orange-600 mx-auto mb-3" />
              <p className="text-foreground/70 text-sm mb-2">Days on Market</p>
              <p className="text-2xl font-bold text-foreground">{market.medianDaysOnMarket}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Market Overview */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Market Overview</h2>
              <p className="text-foreground/70 leading-relaxed mb-6">
                {market.description}
              </p>
              <p className="text-foreground/70 leading-relaxed">
                {market.marketInsights}
              </p>
            </div>

            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Key Demographics</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-foreground/70 text-sm mb-2">Average Buyer Age</p>
                  <p className="text-2xl font-bold text-foreground">{market.demographics.avgAge} years</p>
                </div>
                <div className="border-t pt-4">
                  <p className="text-foreground/70 text-sm mb-2">Owner-Occupants</p>
                  <p className="text-2xl font-bold text-foreground">{market.demographics.familiesPercent}</p>
                </div>
                <div className="border-t pt-4">
                  <p className="text-foreground/70 text-sm mb-2">Investors</p>
                  <p className="text-2xl font-bold text-foreground">{market.demographics.investorsPercent}</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Top Areas */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Top Areas in {market.name}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {market.topAreas.map((area, idx) => (
              <Card key={idx} className="p-6 hover:shadow-lg transition">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">{area}</h3>
                    <p className="text-sm text-foreground/70">
                      Premier location in {market.name} offering excellent opportunities for residential and commercial investments
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Potential */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Investment Potential</h2>
          
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="font-bold text-foreground mb-2">Capital Appreciation</h3>
              <p className="text-foreground/70 text-sm">
                With a market price change of {market.priceChange}, {market.name} shows strong potential for capital appreciation, making it attractive for long-term investors.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-foreground mb-2">Rental Income</h3>
              <p className="text-foreground/70 text-sm">
                The demographics show {market.demographics.investorsPercent} investor interest, indicating strong rental demand. Property owners can expect reliable rental income streams.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-foreground mb-2">Market Liquidity</h3>
              <p className="text-foreground/70 text-sm">
                With {market.activeListings} active listings and an average time of {market.medianDaysOnMarket} days to sale, the market demonstrates good liquidity for investors wanting to exit.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-foreground mb-2">Growth Corridor</h3>
              <p className="text-foreground/70 text-sm">
                {market.name} is positioned in a growth corridor with ongoing infrastructure development, suggesting strong future appreciation potential.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Find Your Next Property in {market.name}</h2>
          <p className="text-lg text-white/90 mb-8">
            Browse available listings and connect with our expert agents
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/search">
              <Button className="bg-white text-primary hover:bg-gray-100">
                Search Properties
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                Schedule Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
