import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { NeighborhoodCard } from '@/components/NeighborhoodCard'
import { neighborhoods } from '@/lib/data/neighborhoods'
import { Button } from '@/components/ui/button'
import { Search } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Neighborhoods & Communities | Afriora',
  description: 'Explore detailed guides to Kenya\'s premier neighborhoods including market data, amenities, schools, and investment insights.',
}

export default function NeighborhoodsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Explore Kenya's Premier Neighborhoods
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Discover detailed community guides with market insights, amenities, schools, and everything you need to know about each neighborhood.
            </p>
            <Link href="/search">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 flex items-center gap-2">
                <Search className="w-5 h-5" />
                Search Properties by Neighborhood
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Neighborhoods Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Featured Neighborhoods */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-12">Featured Neighborhoods</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {neighborhoods.slice(0, 3).map((neighborhood) => (
                <NeighborhoodCard
                  key={neighborhood.id}
                  neighborhood={neighborhood}
                />
              ))}
            </div>
          </div>

          {/* All Neighborhoods */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-12">All Communities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {neighborhoods.map((neighborhood) => (
                <NeighborhoodCard
                  key={neighborhood.id}
                  neighborhood={neighborhood}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            About Our Neighborhood Guides
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-3">What information do we provide?</h3>
              <p className="text-gray-600">
                Our comprehensive neighborhood guides include market statistics, average prices, price per square meter, 
                number of active listings, schools, transportation options, amenities, demographics, and expert market insights.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-3">How often is the data updated?</h3>
              <p className="text-gray-600">
                Our market data is updated monthly to reflect the latest trends, prices, and listings in each neighborhood, 
                ensuring you have the most current information.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-3">Can I get more information about a specific area?</h3>
              <p className="text-gray-600">
                Yes! Click on any neighborhood card to access detailed information, property listings in that area, 
                school options, and contact our team for personalized recommendations.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-3">How can I find properties in my favorite neighborhood?</h3>
              <p className="text-gray-600">
                You can use our advanced search feature or visit a specific neighborhood's page to browse all available 
                properties with detailed filters for price, size, and amenities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
