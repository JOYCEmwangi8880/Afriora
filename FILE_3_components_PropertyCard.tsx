// ========================================
// FILE: components/PropertyCard.tsx
// STATUS: MODIFIED
// COPIES TO: components/PropertyCard.tsx
// ========================================

'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Heart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface PropertyCardProps {
  id: string | number
  title: string
  location?: string
  address?: string
  price: number
  bedrooms?: number
  beds?: number
  bathrooms?: number
  baths?: number
  sqft: number | string
  image: string
  featured?: boolean
}

export function PropertyCard({
  id,
  title,
  location,
  address,
  price,
  bedrooms,
  beds,
  bathrooms,
  baths,
  sqft,
  image,
  featured,
}: PropertyCardProps) {
  const displayLocation = location || address
  const displayBeds = bedrooms || beds
  const displayBaths = bathrooms || baths
  const displaySqft = typeof sqft === 'string' ? sqft : sqft?.toLocaleString()
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
      <div className="relative h-64 overflow-hidden group">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {featured && (
          <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
            Featured
          </Badge>
        )}
        <button className="absolute top-4 right-4 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className="w-5 h-5 text-foreground" />
        </button>
      </div>

      <div className="p-6">
        <p className="text-sm text-black font-semibold mb-2">{displayLocation}</p>
        <h3 className="text-xl font-bold text-black mb-4 line-clamp-2">{title}</h3>
        
        <div className="mb-4 pb-4 border-b border-gray-200">
          <p className="text-3xl font-bold text-black">
            KES {(price / 1_000_000).toFixed(1)}M
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {displayBeds && (
            <div>
              <p className="text-2xl font-bold text-foreground">{displayBeds}</p>
              <p className="text-sm text-foreground/60">Beds</p>
            </div>
          )}
          {displayBaths && (
            <div>
              <p className="text-2xl font-bold text-foreground">{displayBaths}</p>
              <p className="text-sm text-foreground/60">Baths</p>
            </div>
          )}
          {displaySqft && (
            <div>
              <p className="text-lg font-bold text-foreground">{displaySqft}</p>
              <p className="text-sm text-foreground/60">Sq ft</p>
            </div>
          )}
        </div>

        <Link href={`/properties/${id}`}>
        <Button className="w-full bg-black hover:bg-gray-800 text-white">
          View Details
        </Button>
      </Link>
      </div>
    </div>
  )
}
