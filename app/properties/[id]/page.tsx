'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { properties, getPropertyById, Property } from '@/lib/data/properties'
import {
  MapPin,
  Bed,
  Bath,
  Ruler,
  DollarSign,
  Zap,
  Droplet,
  Trees,
  Shield,
  Users,
  Phone,
  Mail,
  Share2,
  Heart,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  TrendingUp,
  Clock,
  Home as HomeIcon,
  Navigation as NavigationIcon,
} from 'lucide-react'

export default function PropertyDetailPage() {
  const params = useParams()
  const propertyId = params.id as string
  const property = getPropertyById(propertyId)

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  if (!property) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <HomeIcon className="w-16 h-16 text-gray-300 mb-4" />
          <h1 className="text-3xl font-bold text-foreground mb-2">Property Not Found</h1>
          <p className="text-gray-600 mb-8">The property you're looking for doesn't exist.</p>
          <Link href="/properties">
            <Button className="bg-primary hover:bg-primary/90">Back to Properties</Button>
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  // Get similar properties
  const similarProperties = property.similarProperties
    .map((id: string) => getPropertyById(id))
    .filter(Boolean) as Property[]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length)
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-primary">
              Properties
            </Link>
            <span>/</span>
            <span className="text-foreground font-semibold truncate">{property.title}</span>
          </div>
        </div>
      </div>

      {/* Image Gallery Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Main Image */}
            <div className="lg:col-span-2">
              <div className="relative h-96 lg:h-[500px] overflow-hidden rounded-lg bg-gray-200 group">
                <Image
                  src={property.images[currentImageIndex]}
                  alt={property.title}
                  fill
                  className="object-cover"
                  priority
                />

                {/* Image Counter */}
                <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {property.images.length}
                </div>

                {/* Navigation Buttons */}
                {property.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-foreground p-2 rounded-full transition opacity-0 group-hover:opacity-100"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-foreground p-2 rounded-full transition opacity-0 group-hover:opacity-100"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}

                {/* Badge */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className={property.status === 'For Sale' ? 'bg-blue-600' : 'bg-green-600'}>
                    {property.status}
                  </Badge>
                </div>
              </div>

              {/* Thumbnail Strip */}
              {property.images.length > 1 && (
                <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                  {property.images.map((image: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`relative h-20 w-24 flex-shrink-0 rounded-lg overflow-hidden transition ${
                        idx === currentImageIndex ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Image src={image} alt={`View ${idx + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Price & Quick Stats */}
            <div className="lg:col-span-1 space-y-4">
              {/* Price Card */}
              <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <p className="text-sm text-gray-600">Listed Price</p>
                </div>
                <p className="text-4xl font-bold text-primary mb-2">
                  KES {(property.price / 1000000).toFixed(1)}M
                </p>
                <p className="text-sm text-gray-600">
                  KES {(property.pricePerSqm / 1000).toFixed(0)}K per sqm
                </p>

                {/* Market Insight */}
                {property.marketInsights.appreciationRate > 0 && (
                  <div className="mt-4 pt-4 border-t border-primary/20 flex items-center gap-2 text-green-600">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-semibold">
                      +{property.marketInsights.appreciationRate}% appreciation
                    </span>
                  </div>
                )}
              </Card>

              {/* Quick Stats */}
              {property.bedrooms > 0 && (
                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Quick Stats</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Bed className="w-5 h-5 text-primary" />
                      <span>{property.bedrooms} Bedrooms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Bath className="w-5 h-5 text-primary" />
                      <span>{property.bathrooms} Bathrooms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Ruler className="w-5 h-5 text-primary" />
                      <span>{property.squareFeet.toLocaleString()} Sq.Ft</span>
                    </div>
                  </div>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="space-y-2">
                <Link href="/contact" className="block">
                  <Button className="w-full bg-primary hover:bg-primary/90 h-12 text-base">
                    Schedule Viewing
                  </Button>
                </Link>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="flex-1"
                    onClick={() => setIsFavorite(!isFavorite)}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current text-red-500' : ''}`} />
                  </Button>
                  <Button variant="outline" size="icon" className="flex-1">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{property.title}</h1>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <MapPin className="w-5 h-5" />
                <span className="text-lg">{property.location}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <Badge variant="outline" className="bg-blue-50 border-blue-200">
                  {property.propertyType}
                </Badge>
                <Badge variant="outline" className="bg-green-50 border-green-200">
                  {property.status}
                </Badge>
              </div>
            </div>

            {/* Description */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-gray-700 leading-relaxed text-lg">{property.description}</p>
            </Card>

            {/* Features Grid */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">Key Features</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(property.features).map(([feature, value]) => {
                  if (!value) return null
                  const featureName = feature
                    .replace(/([A-Z])/g, ' $1')
                    .toLowerCase()
                    .split(' ')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ')

                  return (
                    <div key={feature} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-foreground">{featureName}</span>
                    </div>
                  )
                })}
              </div>
            </Card>

            {/* Amenities */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((amenity: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <Zap className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-foreground">{amenity}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Location & Transport */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">Location & Transport</h2>
              <div className="space-y-6">
                {/* Nearby Amenities */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Nearby Amenities
                  </h3>
                  <ul className="space-y-2">
                    {property.location_details.nearbyAmenities.map((amenity: string, idx: number) => (
                      <li key={idx} className="text-gray-700 flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        {amenity}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Distance */}
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <NavigationIcon className="w-5 h-5 text-primary" />
                    Distance to Key Locations
                  </h3>
                  <p className="text-gray-700">{property.location_details.distanceToNairobi}</p>
                </div>
              </div>
            </Card>

            {/* Market Insights */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <h2 className="text-2xl font-bold text-foreground mb-6">Market Insights</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <p className="text-3xl font-bold text-green-600">
                      {property.marketInsights.appreciationRate}%
                    </p>
                  </div>
                  <p className="text-sm text-gray-600">Annual Appreciation</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary mb-2">
                    {property.marketInsights.averageRentalYield}%
                  </p>
                  <p className="text-sm text-gray-600">Rental Yield</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Clock className="w-5 h-5 text-orange-600" />
                    <p className="text-3xl font-bold text-orange-600">
                      {property.marketInsights.daysOnMarket}
                    </p>
                  </div>
                  <p className="text-sm text-gray-600">Avg. Days on Market</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Agent & CTA */}
          <div className="lg:col-span-1 space-y-6">
            {/* Agent Card */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Your Real Estate Agent</h3>

              <div className="mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-foreground text-lg">{property.agent.name}</h4>
                <p className="text-sm text-gray-600">Licensed Real Estate Agent</p>
              </div>

              <div className="space-y-3 border-t border-gray-200 pt-4">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
                >
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-semibold text-foreground">{property.agent.phone}</span>
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
                >
                  <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-semibold text-foreground truncate">
                    {property.agent.email}
                  </span>
                </a>
              </div>

              <Link href="/contact" className="block mt-4">
                <Button className="w-full bg-primary hover:bg-primary/90">Contact Agent</Button>
              </Link>
            </Card>

            {/* Investment Summary */}
            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Investment Potential
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Property Type</span>
                  <span className="font-semibold text-foreground">{property.propertyType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Location</span>
                  <span className="font-semibold text-foreground">{property.county}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-green-200">
                  <span className="text-gray-600">Est. Rental Yield</span>
                  <span className="font-semibold text-green-600">
                    KES {((property.price * property.marketInsights.averageRentalYield) / 100 / 12).toLocaleString()} /mo
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Similar Properties */}
      {similarProperties.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8">Similar Properties</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {similarProperties.map((prop: Property | null) => {
                if (!prop) return null
                return (
                  <Link key={prop.id} href={`/properties/${prop.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-all cursor-pointer h-full group">
                      <div className="relative h-64 overflow-hidden bg-gray-200">
                        <Image
                          src={prop.image}
                          alt={prop.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                          <p className="text-white text-xl font-bold">
                            KES {(prop.price / 1000000).toFixed(1)}M
                          </p>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{prop.title}</h3>
                        <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                          <MapPin className="w-4 h-4" />
                          {prop.location}
                        </div>
                        {prop.bedrooms > 0 && (
                          <div className="flex gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Bed className="w-4 h-4" /> {prop.bedrooms}
                            </span>
                            <span className="flex items-center gap-1">
                              <Bath className="w-4 h-4" /> {prop.bathrooms}
                            </span>
                          </div>
                        )}
                      </div>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make a Move?</h2>
          <p className="text-lg text-white/90 mb-8">
            Contact our team today to schedule a viewing or get more information about this property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-primary hover:bg-gray-100 px-8 py-3 text-lg font-semibold">
                Schedule Viewing
              </Button>
            </Link>
            <Link href="/properties">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold"
              >
                Browse More Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
