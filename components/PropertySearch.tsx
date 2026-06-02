'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ChevronDown, Search } from 'lucide-react'
import { KENYAN_COUNTIES, PRICE_RANGES, BEDROOM_OPTIONS, PROPERTY_TYPES } from '@/lib/data/properties'

export interface SearchFilters {
  location: string
  priceMin: number
  priceMax: number
  bedrooms: number
  bathrooms: number
  propertyType: string
}

interface PropertySearchProps {
  onSearch?: (filters: SearchFilters) => void
  isLoading?: boolean
}

export function PropertySearch({ onSearch, isLoading = false }: PropertySearchProps) {
  const [location, setLocation] = useState('')
  const [priceMin, setPriceMin] = useState(0)
  const [priceMax, setPriceMax] = useState(100000000)
  const [bedrooms, setBedrooms] = useState(0)
  const [bathrooms, setBathrooms] = useState(0)
  const [propertyType, setPropertyType] = useState('all')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleSearch = () => {
    const filters: SearchFilters = {
      location,
      priceMin,
      priceMax,
      bedrooms,
      bathrooms,
      propertyType,
    }
    
    if (onSearch) {
      onSearch(filters)
    } else {
      // Build query string and redirect
      const params = new URLSearchParams()
      if (location) params.append('location', location)
      if (priceMin > 0) params.append('priceMin', priceMin.toString())
      if (priceMax < 100000000) params.append('priceMax', priceMax.toString())
      if (bedrooms > 0) params.append('bedrooms', bedrooms.toString())
      if (bathrooms > 0) params.append('bathrooms', bathrooms.toString())
      if (propertyType !== 'all') params.append('propertyType', propertyType)
      
      window.location.href = `/properties?${params.toString()}`
    }
  }

  const handleReset = () => {
    setLocation('')
    setPriceMin(0)
    setPriceMax(100000000)
    setBedrooms(0)
    setBathrooms(0)
    setPropertyType('all')
    setShowAdvanced(false)
  }

  return (
    <div className="space-y-4">
      {/* Main Search Bar */}
      <Card className="p-6 bg-white border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
          {/* Location Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <Select value={location || 'all'} onValueChange={(v) => setLocation(v === 'all' ? '' : v)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select County" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Counties</SelectItem>
                {KENYAN_COUNTIES.map((county) => (
                  <SelectItem key={county} value={county}>
                    {county}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
            <Select value={`${priceMin}-${priceMax}`} onValueChange={(value) => {
              const [min, max] = value.split('-').map(Number)
              setPriceMin(min)
              setPriceMax(max)
            }}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Price" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0-100000000">All Prices</SelectItem>
                {PRICE_RANGES.map((range) => (
                  <SelectItem key={`${range.min}-${range.max}`} value={`${range.min}-${range.max}`}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Bedrooms */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
            <Select value={bedrooms.toString()} onValueChange={(v) => setBedrooms(Number(v))}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">Any</SelectItem>
                {BEDROOM_OPTIONS.filter((b) => b > 0).map((b) => (
                  <SelectItem key={b} value={b.toString()}>
                    {b}+ Bedrooms
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Bathrooms */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms</label>
            <Select value={bathrooms.toString()} onValueChange={(v) => setBathrooms(Number(v))}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">Any</SelectItem>
                {[1, 2, 3, 4, 5].map((b) => (
                  <SelectItem key={b} value={b.toString()}>
                    {b}+ Bathrooms
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <Button
              onClick={handleSearch}
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-white flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              {isLoading ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </div>

        {/* Advanced Filters Toggle */}
        <div className="border-t border-gray-200 pt-4">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
            />
            Advanced Filters
          </button>

          {/* Advanced Filters */}
          {showAdvanced && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200">
              {/* Property Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {PROPERTY_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* More filters can be added here */}
              <div className="flex items-end">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="w-full border-gray-300 hover:bg-gray-50"
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
        {KENYAN_COUNTIES.slice(0, 4).map((county) => (
          <Link
            key={county}
            href={`/properties?location=${county}`}
            className="text-center p-3 rounded-lg bg-white border border-gray-200 hover:border-primary hover:shadow-sm transition text-foreground hover:text-primary"
          >
            {county}
          </Link>
        ))}
      </div>
    </div>
  )
}
