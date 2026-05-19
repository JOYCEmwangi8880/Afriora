'use client'

import { useState, useCallback } from 'react'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { PropertyCard } from '@/components/PropertyCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { properties } from '@/lib/properties'
import { Search, X } from 'lucide-react'

export default function SearchProperties() {
  const [filters, setFilters] = useState({
    location: '',
    priceMin: '',
    priceMax: '',
    bedrooms: '',
    bathrooms: '',
    propertyType: '',
  })

  const [filteredProperties, setFilteredProperties] = useState(properties)
  const [hasSearched, setHasSearched] = useState(false)

  const handleFilterChange = useCallback((field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }))
  }, [])

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    
    let results = properties

    // Apply filters
    if (filters.location) {
      results = results.filter(p => p.location.toLowerCase().includes(filters.location.toLowerCase()))
    }

    if (filters.priceMin) {
      results = results.filter(p => p.price >= parseInt(filters.priceMin))
    }

    if (filters.priceMax) {
      results = results.filter(p => p.price <= parseInt(filters.priceMax))
    }

    if (filters.bedrooms) {
      results = results.filter(p => p.bedrooms === parseInt(filters.bedrooms))
    }

    if (filters.bathrooms) {
      results = results.filter(p => p.bathrooms === parseInt(filters.bathrooms))
    }

    if (filters.propertyType) {
      // Property type filter - properties don't have type field yet
    }

    setFilteredProperties(results)
    setHasSearched(true)
  }, [filters])

  const handleReset = useCallback(() => {
    setFilters({
      location: '',
      priceMin: '',
      priceMax: '',
      bedrooms: '',
      bathrooms: '',
      propertyType: '',
    })
    setFilteredProperties(properties)
    setHasSearched(false)
  }, [])

  const isFiltersActive = Object.values(filters).some(v => v !== '')

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white px-6 py-12 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Find Your Perfect Property</h1>
          <p className="text-xl text-white/90">Search through our extensive collection of premium properties</p>
        </div>
      </section>

      {/* Search Filters */}
      <section className="px-6 py-12 sm:px-8 lg:px-12 bg-white border-b">
        <div className="max-w-6xl mx-auto">
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4">
              {/* Location */}
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="County or Area"
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="mt-2"
                />
              </div>

              {/* Property Type */}
              <div>
                <Label htmlFor="propertyType">Property Type</Label>
                <Select value={filters.propertyType || "all"} onValueChange={(value) => handleFilterChange('propertyType', value === 'all' ? '' : value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="land">Land</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Min Price */}
              <div>
                <Label htmlFor="priceMin">Min Price (KES)</Label>
                <Input
                  id="priceMin"
                  type="number"
                  placeholder="0"
                  value={filters.priceMin}
                  onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                  className="mt-2"
                />
              </div>

              {/* Max Price */}
              <div>
                <Label htmlFor="priceMax">Max Price (KES)</Label>
                <Input
                  id="priceMax"
                  type="number"
                  placeholder="100,000,000"
                  value={filters.priceMax}
                  onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                  className="mt-2"
                />
              </div>

              {/* Bedrooms */}
              <div>
                <Label htmlFor="bedrooms">Bedrooms</Label>
                <Select value={filters.bedrooms || "any"} onValueChange={(value) => handleFilterChange('bedrooms', value === 'any' ? '' : value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="4">4+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Bathrooms */}
              <div>
                <Label htmlFor="bathrooms">Bathrooms</Label>
                <Select value={filters.bathrooms || "any"} onValueChange={(value) => handleFilterChange('bathrooms', value === 'any' ? '' : value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="gap-2">
                <Search className="w-4 h-4" />
                Search
              </Button>
              {isFiltersActive && (
                <Button type="button" variant="outline" onClick={handleReset} className="gap-2">
                  <X className="w-4 h-4" />
                  Clear Filters
                </Button>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Results */}
      <section className="px-6 py-16 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {hasSearched && (
            <div className="mb-8">
              <p className="text-foreground/70">
                Found <span className="font-bold text-foreground">{filteredProperties.length}</span> properties
                {isFiltersActive && ' matching your criteria'}
              </p>
            </div>
          )}

          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>
          ) : hasSearched ? (
            <Card className="p-12 text-center">
              <p className="text-foreground/70 mb-4">No properties found matching your criteria.</p>
              <p className="text-foreground/70 mb-6">Try adjusting your filters or view all properties.</p>
              <Button onClick={handleReset} variant="outline">
                View All Properties
              </Button>
            </Card>
          ) : (
            <Card className="p-12 text-center">
              <p className="text-foreground/70 mb-4">Use the filters above to search for properties</p>
              <Button onClick={() => setFilteredProperties(properties)} variant="outline">
                View All Properties
              </Button>
            </Card>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
