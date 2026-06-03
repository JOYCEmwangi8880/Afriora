import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { neighborhoods } from '@/lib/data/neighborhoods'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin, Home, TrendingUp, GraduationCap, Car, DollarSign, Clock, Users, MapIcon } from 'lucide-react'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export const generateStaticParams = () => {
  return neighborhoods.map((neighborhood) => ({
    slug: neighborhood.slug,
  }))
}

export const generateMetadata = ({ params }: { params: { slug: string } }) => {
  const neighborhood = neighborhoods.find(n => n.slug === params.slug)
  if (!neighborhood) return {}

  return {
    title: `${neighborhood.name} - Real Estate Guide | Afriora`,
    description: `${neighborhood.description} Explore market data, amenities, schools, and investment opportunities in ${neighborhood.name}.`,
  }
}

export default function NeighborhoodDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const neighborhood = neighborhoods.find(n => n.slug === params.slug)

  if (!neighborhood) {
    notFound()
  }

  const relatedNeighborhoods = neighborhoods.filter(
    n => n.id !== neighborhood.id && 
    neighborhood.nearbyNeighborhoods.includes(n.name)
  )

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section with Image */}
      <section className="relative h-96 w-full overflow-hidden">
        <Image
          src={neighborhood.image}
          alt={neighborhood.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 md:p-12">
          <div className="max-w-7xl mx-auto w-full">
            <Badge className="bg-white text-primary mb-4">
              {neighborhood.county}
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              {neighborhood.name}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl">
              {neighborhood.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Overview & Quick Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Description */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-foreground mb-4">About {neighborhood.name}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {neighborhood.description}
              </p>
              <p className="text-gray-600 text-base leading-relaxed italic">
                {neighborhood.marketInsights}
              </p>
            </div>

            {/* Quick Stats Card */}
            <div className="lg:col-span-1">
              <Card className="p-8 sticky top-24">
                <h3 className="text-xl font-bold text-foreground mb-6">Market Summary</h3>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <p className="text-sm text-gray-600 mb-1">Average Price</p>
                    <p className="text-2xl font-bold text-foreground">{neighborhood.averagePrice}</p>
                  </div>
                  <div className="border-b pb-4">
                    <p className="text-sm text-gray-600 mb-1">Price Range</p>
                    <p className="text-lg font-semibold text-foreground">{neighborhood.priceRange}</p>
                  </div>
                  <div className="border-b pb-4">
                    <p className="text-sm text-gray-600 mb-1">Price per Sqm</p>
                    <p className="text-lg font-bold text-foreground">{neighborhood.averagePricePerSqm}</p>
                  </div>
                  <div className="border-b pb-4">
                    <p className="text-sm text-gray-600 mb-1">Active Properties</p>
                    <p className="text-lg font-bold text-foreground">{neighborhood.properties}</p>
                  </div>
                  <div className="border-b pb-4">
                    <p className="text-sm text-gray-600 mb-1">Days on Market</p>
                    <p className="text-lg font-bold text-foreground">{neighborhood.medianDaysOnMarket} days</p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <p className="text-sm text-gray-600">Price Trend</p>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="font-bold text-green-600">{neighborhood.priceChange}</span>
                    </div>
                  </div>
                </div>
                <Link href="/search">
                  <Button className="w-full mt-6 bg-primary text-white hover:bg-primary/90">
                    View Properties
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </Card>
            </div>
          </div>

          {/* Key Highlights */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8">Why Choose {neighborhood.name}?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {neighborhood.highlights.map((highlight) => (
                <Card key={highlight} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Home className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{highlight}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8">Amenities & Facilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {neighborhood.amenities.map((amenity) => (
                <div key={amenity} className="flex items-start gap-3 p-4 bg-secondary rounded-lg">
                  <MapIcon className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Schools */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-primary" />
              Schools & Education
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {neighborhood.schools.map((school) => (
                <Card key={school.name} className="p-6">
                  <h3 className="font-bold text-foreground mb-3">{school.name}</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><strong>Level:</strong> {school.level}</p>
                    <p><strong>Distance:</strong> {school.distance}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Transportation */}
          <div className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
                <Car className="w-8 h-8 text-primary" />
                Transportation
              </h2>
              <Card className="p-8">
                <p className="text-gray-600 mb-6">
                  {neighborhood.transport.description}
                </p>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-secondary rounded-lg">
                    <span className="text-foreground font-semibold">To Nairobi Downtown</span>
                    <span className="text-primary font-bold">{neighborhood.transport.toDowntown}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-secondary rounded-lg">
                    <span className="text-foreground font-semibold">To Jomo Kenyatta Airport</span>
                    <span className="text-primary font-bold">{neighborhood.transport.toJomo}</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Demographics */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
                <Users className="w-8 h-8 text-primary" />
                Demographics
              </h2>
              <Card className="p-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-secondary rounded-lg">
                    <span className="text-foreground font-semibold">Average Age</span>
                    <span className="text-primary font-bold">{neighborhood.demographics.avgAge}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-secondary rounded-lg">
                    <span className="text-foreground font-semibold">Families</span>
                    <span className="text-primary font-bold">{neighborhood.demographics.familiesPercent}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-secondary rounded-lg">
                    <span className="text-foreground font-semibold">Investors</span>
                    <span className="text-primary font-bold">{neighborhood.demographics.investorsPercent}</span>
                  </div>
                  {neighborhood.demographics.expatPercent && (
                    <div className="flex justify-between items-center p-4 bg-secondary rounded-lg">
                      <span className="text-foreground font-semibold">Expatriate Community</span>
                      <span className="text-primary font-bold">{neighborhood.demographics.expatPercent}</span>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-primary rounded-2xl p-8 md:p-12 text-white text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find Your Home in {neighborhood.name}?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Browse available properties, get a home valuation, or contact our team for personalized assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/search">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                  View Properties
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>

          {/* Related Neighborhoods */}
          {relatedNeighborhoods.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Nearby Neighborhoods</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedNeighborhoods.map((related) => (
                  <Link key={related.id} href={`/neighborhoods/${related.slug}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-all cursor-pointer h-full">
                      <div className="relative h-40 w-full overflow-hidden bg-gray-200">
                        <Image
                          src={related.image}
                          alt={related.name}
                          fill
                          className="object-cover hover:scale-110 transition-transform"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-foreground mb-2">{related.name}</h3>
                        <p className="text-sm text-gray-600 mb-4">{related.shortDescription}</p>
                        <p className="font-semibold text-primary">{related.averagePrice}</p>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
