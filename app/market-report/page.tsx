import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getAllMarkets } from '@/lib/data/market-data'
import { TrendingUp, Home, DollarSign, Calendar } from 'lucide-react'
import Link from 'next/link'

export default function MarketReport() {
  const markets = getAllMarkets()

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white px-6 py-16 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Market Reports</h1>
          <p className="text-xl text-white/90 mb-6 max-w-2xl">
            Comprehensive market analysis for Kenya's top real estate destinations. Get insights into pricing trends, market dynamics, and investment opportunities.
          </p>
        </div>
      </section>

      {/* Market Overview */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Market Overview by County</h2>
          
          <div className="space-y-6">
            {markets.map((market) => (
              <Card key={market.id} className="p-8 hover:shadow-lg transition">
                <div className="grid md:grid-cols-4 gap-6 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-2">{market.name}</h3>
                    <p className="text-sm text-foreground/70">{market.region}</p>
                  </div>
                  
                  <div className="border-l pl-6">
                    <p className="text-sm text-foreground/70 mb-1">Average Price</p>
                    <p className="text-xl font-bold text-foreground">{market.averagePrice}</p>
                    <p className="text-xs text-foreground/60 mt-1">Per Sqm: {market.pricePerSqm}</p>
                  </div>
                  
                  <div className="border-l pl-6">
                    <p className="text-sm text-foreground/70 mb-1">Active Listings</p>
                    <p className="text-xl font-bold text-foreground">{market.activeListings}</p>
                    <p className="text-xs text-foreground/60 mt-1">of {market.totalProperties} total</p>
                  </div>
                  
                  <div className="border-l pl-6">
                    <p className="text-sm text-foreground/70 mb-1">Market Trend</p>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <p className="text-xl font-bold text-green-600">{market.priceChange}</p>
                    </div>
                    <p className="text-xs text-foreground/60 mt-1">Avg Days: {market.medianDaysOnMarket}</p>
                  </div>
                </div>

                {/* Expandable Details */}
                <div className="border-t pt-6 mt-6 grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-foreground mb-3">Top Areas</h4>
                    <div className="flex flex-wrap gap-2">
                      {market.topAreas.map((area, idx) => (
                        <span key={idx} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-foreground mb-3">Market Demographics</h4>
                    <ul className="space-y-2 text-sm text-foreground/70">
                      <li>• Average Age: {market.demographics.avgAge} years</li>
                      <li>• Families: {market.demographics.familiesPercent}</li>
                      <li>• Investors: {market.demographics.investorsPercent}</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <p className="text-foreground/80 mb-4">{market.marketInsights}</p>
                  <Link href={`/market-report/${market.id}`}>
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                      View Detailed Report
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Key Market Metrics</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <DollarSign className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="text-foreground/70 text-sm mb-2">Total Market Value</p>
              <p className="text-2xl font-bold text-foreground">KES 4.2T+</p>
            </Card>

            <Card className="p-6 text-center">
              <Home className="w-8 h-8 text-accent mx-auto mb-3" />
              <p className="text-foreground/70 text-sm mb-2">Active Properties</p>
              <p className="text-2xl font-bold text-foreground">2,150+</p>
            </Card>

            <Card className="p-6 text-center">
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <p className="text-foreground/70 text-sm mb-2">Avg Price Growth</p>
              <p className="text-2xl font-bold text-foreground">+4.0%</p>
            </Card>

            <Card className="p-6 text-center">
              <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <p className="text-foreground/70 text-sm mb-2">Avg Time to Sale</p>
              <p className="text-2xl font-bold text-foreground">33 Days</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Market Insights</h2>
          
          <div className="space-y-6">
            <Card className="p-6 border-l-4 border-l-primary">
              <h3 className="font-bold text-foreground mb-2">Urbanization Driving Growth</h3>
              <p className="text-foreground/70">
                Kenya's rapid urbanization is creating strong demand for residential properties in major cities and satellite towns. Metropolitan areas continue to attract both owner-occupants and investors.
              </p>
            </Card>

            <Card className="p-6 border-l-4 border-l-accent">
              <h3 className="font-bold text-foreground mb-2">Rising Middle Class</h3>
              <p className="text-foreground/70">
                Expansion of the middle class is driving demand for quality residential properties in premium and mid-range segments. This segment offers excellent opportunities for investors seeking stable returns.
              </p>
            </Card>

            <Card className="p-6 border-l-4 border-l-green-600">
              <h3 className="font-bold text-foreground mb-2">Infrastructure Development</h3>
              <p className="text-foreground/70">
                Continued infrastructure improvements, including road networks and utilities, are opening new investment opportunities in emerging areas. Early investors in these locations stand to benefit significantly.
              </p>
            </Card>

            <Card className="p-6 border-l-4 border-l-yellow-600">
              <h3 className="font-bold text-foreground mb-2">Tech-Enabled Real Estate</h3>
              <p className="text-foreground/70">
                Digital platforms and proptech solutions are transforming the real estate market, making property searches and transactions more efficient. This is improving market transparency and accessibility.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Invest?</h2>
          <p className="text-lg text-white/90 mb-8">
            Get personalized insights and find the perfect property for your needs
          </p>
          <Link href="/properties">
            <Button className="bg-white text-primary hover:bg-gray-100 px-8">
              Browse Properties
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
