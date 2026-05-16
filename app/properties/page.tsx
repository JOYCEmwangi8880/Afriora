'use client'

import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { PropertyCard } from '@/components/PropertyCard'
import { Button } from '@/components/ui/button'

const PROPERTIES = [
  {
    id: 1,
    title: 'Luxurious Modern Home - Karen',
    address: 'Karen, Nairobi',
    price: 85000000,
    beds: 6,
    baths: 5,
    sqft: '5,500',
    image: '/property-karen-1.jpg',
    featured: true,
  },
  {
    id: 2,
    title: 'Elegant Villa - Westlands',
    address: 'Westlands, Nairobi',
    price: 120000000,
    beds: 5,
    baths: 4,
    sqft: '4,200',
    image: '/property-westlands-1.jpg',
    featured: true,
  },
  {
    id: 3,
    title: 'Contemporary Home - Nakuru',
    address: 'Nakuru County',
    price: 35000000,
    beds: 5,
    baths: 4,
    sqft: '4,000',
    image: '/property-nakuru-1.jpg',
    featured: true,
  },
  {
    id: 4,
    title: 'Lakeside Property - Naivasha',
    address: 'Naivasha, Rift Valley',
    price: 42000000,
    beds: 4,
    baths: 3,
    sqft: '3,500',
    image: '/property-naivasha-1.jpg',
    featured: false,
  },
  {
    id: 5,
    title: 'Beachfront Villa - Mombasa',
    address: 'Mombasa County',
    price: 95000000,
    beds: 5,
    baths: 5,
    sqft: '4,800',
    image: '/property-mombasa-1.jpg',
    featured: true,
  },
  {
    id: 6,
    title: 'Modern Townhouse - Nairobi CBD',
    address: 'Nairobi CBD',
    price: 55000000,
    beds: 3,
    baths: 2,
    sqft: '2,500',
    image: '/property-nairobi-2.jpg',
    featured: false,
  },
  {
    id: 7,
    title: 'Residential Home - Kisumu',
    address: 'Kisumu County',
    price: 28000000,
    beds: 4,
    baths: 3,
    sqft: '3,200',
    image: '/property-kisumu-1.jpg',
    featured: false,
  },
  {
    id: 8,
    title: 'Premium Residence - Nairobi',
    address: 'Upper Hill, Nairobi',
    price: 75000000,
    beds: 4,
    baths: 3,
    sqft: '3,800',
    image: '/property-nairobi-1.jpg',
    featured: false,
  },
]

const COUNTIES = [
  'All Counties',
  'Nairobi',
  'Nakuru',
  'Naivasha',
  'Mombasa',
  'Kisumu',
  'Karen',
  'Westlands',
]

const PRICE_RANGES = [
  { label: 'All Prices', value: 'all' },
  { label: 'Up to 30M', value: '30' },
  { label: '30M - 50M', value: '50' },
  { label: '50M - 75M', value: '75' },
  { label: '75M - 100M', value: '100' },
  { label: '100M+', value: '1000' },
]

const PROPERTY_TYPES = [
  'All Types',
  'Home',
  'Villa',
  'Townhouse',
  'Apartment',
]

export default function PropertiesPage() {
  const [selectedCounty, setSelectedCounty] = useState('All Counties')
  const [selectedPrice, setSelectedPrice] = useState('all')
  const [selectedType, setSelectedType] = useState('All Types')
  const [selectedBeds, setSelectedBeds] = useState('any')

  const filteredProperties = PROPERTIES.filter(property => {
    const countyMatch =
      selectedCounty === 'All Counties' || property.address.includes(selectedCounty)
    
    let priceMatch = true
    if (selectedPrice !== 'all') {
      const maxPrice = parseInt(selectedPrice) * 1000000
      priceMatch = property.price <= maxPrice
    }

    return countyMatch && priceMatch
  })

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Properties Hero */}
      <section className="bg-gradient-to-r from-primary to-primary/80 px-6 py-16 text-white sm:px-12 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Featured Properties
          </h1>
          <p className="mt-4 text-lg text-white/90">
            Explore premium residential properties across Kenya
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="border-b border-gray-200 bg-white px-6 py-8 sm:px-12 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-lg font-semibold text-primary">Filter Properties</h2>
          
          <div className="space-y-6">
            {/* County Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground">County</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {COUNTIES.map(county => (
                  <button
                    key={county}
                    onClick={() => setSelectedCounty(county)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      selectedCounty === county
                        ? 'bg-primary text-white'
                        : 'border border-gray-300 bg-white text-foreground hover:border-primary'
                    }`}
                  >
                    {county}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground">Price Range</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {PRICE_RANGES.map(range => (
                  <button
                    key={range.value}
                    onClick={() => setSelectedPrice(range.value)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      selectedPrice === range.value
                        ? 'bg-primary text-white'
                        : 'border border-gray-300 bg-white text-foreground hover:border-primary'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-muted-foreground">
                Showing {filteredProperties.length} of {PROPERTIES.length} properties
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="px-6 py-16 sm:px-12 lg:px-24">
        <div className="mx-auto max-w-6xl">
          {filteredProperties.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProperties.map(property => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-lg text-muted-foreground">
                No properties found matching your filters. Try adjusting your search.
              </p>
              <Button
                onClick={() => {
                  setSelectedCounty('All Counties')
                  setSelectedPrice('all')
                }}
                className="mt-4 bg-primary text-white hover:bg-primary/90"
              >
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary px-6 py-16 text-white sm:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold">Can't Find What You're Looking For?</h2>
          <p className="mt-4 text-white/90">
            Contact Joyce Mwangi for personalized property recommendations
          </p>
          <a
            href="/contact"
            className="mt-6 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-primary hover:bg-gray-100"
          >
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
