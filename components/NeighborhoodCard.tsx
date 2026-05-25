'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin, Home, TrendingUp } from 'lucide-react'
import type { Neighborhood } from '@/lib/data/neighborhoods'

interface NeighborhoodCardProps {
  neighborhood: Neighborhood
  featured?: boolean
}

export function NeighborhoodCard({ neighborhood, featured = false }: NeighborhoodCardProps) {
  return (
    <Link href={`/neighborhoods/${neighborhood.slug}`}>
      <Card className={`overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full flex flex-col ${featured ? 'md:col-span-2' : ''}`}>
        {/* Image Section */}
        <div className="relative h-48 md:h-56 w-full overflow-hidden bg-gray-200">
          <Image
            src={neighborhood.image}
            alt={neighborhood.name}
            fill
            className="object-cover hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-4 right-4">
            <Badge className="bg-primary text-white">
              {neighborhood.county}
            </Badge>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 flex flex-col">
          {/* Header */}
          <div className="mb-4">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
              {neighborhood.name}
            </h3>
            <p className="text-sm text-gray-600">
              {neighborhood.shortDescription}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-secondary rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Avg. Price</p>
              <p className="font-bold text-foreground">{neighborhood.averagePrice}</p>
            </div>
            <div className="bg-secondary rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Price/Sqm</p>
              <p className="font-bold text-foreground">{neighborhood.averagePricePerSqm}</p>
            </div>
            <div className="bg-secondary rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Properties</p>
              <p className="font-bold text-foreground">{neighborhood.properties}</p>
            </div>
            <div className="bg-secondary rounded-lg p-3 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600 mb-1">Market Trend</p>
                <p className="font-bold text-foreground">{neighborhood.priceChange}</p>
              </div>
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
          </div>

          {/* Amenities Preview */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-gray-700 mb-2">Featured Amenities</p>
            <div className="flex flex-wrap gap-2">
              {neighborhood.amenities.slice(0, 3).map((amenity) => (
                <Badge key={amenity} variant="secondary" className="text-xs">
                  {amenity.split('(')[0].trim()}
                </Badge>
              ))}
              {neighborhood.amenities.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{neighborhood.amenities.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-auto">
            <Button className="w-full bg-primary text-white hover:bg-primary/90 flex items-center justify-center gap-2">
              Explore {neighborhood.name}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  )
}
