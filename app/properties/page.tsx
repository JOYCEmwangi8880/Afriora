'use client'
export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { PropertyCard } from '@/components/PropertyCard'
import { Button } from '@/components/ui/button'
import { properties } from '@/lib/data/properties'
import Link from 'next/link'

const COUNTIES = [
  'All',
  'Nairobi',
  'Nakuru',
  'Mombasa',
  'Uasin Gishu',
  'Kiambu',
  'Kisumu',
  'Machakos',
]

const PRICE_RANGES = [
  { label: 'All Prices', value: 'all' },
  { label: 'Up to 20M', value: '20' },
  { label: '20M - 40M', value: '40' },
  { label: '40M - 60M', value: '60' },
  { label: '60M - 100M', value: '100' },
  { label: '100M+', value: '1000' },
]

const PROPERTY_TYPES = [
  'All Types',
  'Apartment',
  'Townhouse',
  'Standalone',
  'Commercial',
  'Land',
]

const BEDROOM_OPTIONS = [
  { label: 'Any', value: 'any' },
  { label: '1+', value: '1' },
  { label: '2+', value: '2' },
  { label: '3+', value: '3' },
  { label: '4+', value: '4' },
  { label: '5+', value: '5' },
]

export default function PropertiesPage() {
  const searchParams = useSearchParams()
  const countyFromParams = searchParams.get('county') || 'All'
  
  const [selectedCounty, setSelectedCounty] = useState(countyFromParams)
  const [selectedPrice, setSelectedPrice] = useState('all')
  const [selectedType, setSelectedType] = useState('All Types')
  const [selectedBeds, setSelectedBeds] = useState('any')
  
  useEffect(() => {
    if (countyFromParams !== 'All') {
      setSelectedCounty(countyFromParams)
    }
  }, [countyFromParams])

  const filteredProperties = properties.filter(property => {
    const countyMatch =
      selectedCounty === 'All' || property.county === selectedCounty
    
    let priceMatch = true
    if (selectedPrice !== 'all') {
      const maxPrice = parseInt(selectedPrice) * 1000000
      priceMatch = property.price <= maxPrice
    }

    let typeMatch = true
    if (selectedType !== 'All Types') {
      typeMatch = property.type === selectedType
    }

    let bedsMatch = true
    if (selectedBeds !== 'any') {
      bedsMatch = property.bedrooms >= parseInt(selectedBeds)
    }

    return countyMatch && priceMatch && typeMatch && bedsMatch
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
          <h2 className="mb-6 text-lg font-semibold text-black">Filter Properties</h2>
          
          <div className="space-y-6">
            {/* County Filter */}
            <div>
              <label className="block text-sm font-medium text-black">County</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {COUNTIES.map(county => (
                  <button
                    key={county}
                    onClick={() => setSelectedCounty(county)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      selectedCounty === county
                        ? 'bg-black text-white'
                        : 'border border-gray-300 bg-white text-foreground hover:border-black'
                    }`}
                  >
                    {county}
                  </button>
                ))}
              </div>
            </div>

            {/* Bedroom Filter */}
            <div>
              <label className="block text-sm font-medium text-black">Bedrooms</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {BEDROOM_OPTIONS.map(option => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedBeds(option.value)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      selectedBeds === option.value
                        ? 'bg-black text-white'
                        : 'border border-gray-300 bg-white text-foreground hover:border-black'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <label className="block text-sm font-medium text-black">Price Range</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {PRICE_RANGES.map(range => (
                  <button
                    key={range.value}
                    onClick={() => setSelectedPrice(range.value)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      selectedPrice === range.value
                        ? 'bg-black text-white'
                        : 'border border-gray-300 bg-white text-foreground hover:border-black'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Property Type Filter */}
            <div>
              <label className="block text-sm font-medium text-black">Property Type</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROPERTY_TYPES.map(type => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      selectedType === type
                        ? 'bg-black text-white'
                        : 'border border-gray-300 bg-white text-foreground hover:border-black'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Count & Reset */}
            <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-black">{filteredProperties.length}</span> of <span className="font-semibold text-black">{properties.length}</span> properties
              </p>
              {(selectedCounty !== 'All' || selectedPrice !== 'all' || selectedType !== 'All Types' || selectedBeds !== 'any') && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    setSelectedCounty('All')
                    setSelectedPrice('all')
                    setSelectedType('All Types')
                    setSelectedBeds('any')
                  }}
                >
                  Clear Filters
                </Button>
              )}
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
                <PropertyCard 
                  key={property.id} 
                  id={property.id}
                  title={property.title}
                  address={`${property.location}, ${property.county}`}
                  price={property.price}
                  beds={property.bedrooms}
                  baths={property.bathrooms}
                  sqft={property.squareFeet.toString()}
                  image={property.image}
                  featured={true}
                />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-lg text-muted-foreground">
                No properties found matching your filters. Try adjusting your search.
              </p>
              <Button
                onClick={() => {
                  setSelectedCounty('All')
                  setSelectedPrice('all')
                  setSelectedType('All Types')
                  setSelectedBeds('any')
                }}
                className="mt-4 bg-black text-white hover:bg-gray-800"
              >
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black px-6 py-16 text-white sm:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold">Can't Find What You're Looking For?</h2>
          <p className="mt-4 text-white/90">
            Contact our team for personalized property recommendations
          </p>
          <Link href="/contact">
            <Button className="mt-6 bg-white text-black hover:bg-gray-100">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
