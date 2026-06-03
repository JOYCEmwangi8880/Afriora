'use client'

import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const COUNTIES = [
  {
    name: 'Nairobi',
    county: 'Nairobi',
    description: 'Kenya\'s vibrant capital with world-class properties and amenities',
    image: '/county-nairobi.png',
    properties: 156,
  },
  {
    name: 'Nakuru',
    county: 'Nakuru',
    description: 'Growing commercial hub with stunning residential developments',
    image: '/county-nakuru.png',
    properties: 89,
  },
  {
    name: 'Naivasha',
    county: 'Nakuru',
    description: 'Scenic lakeside county perfect for peaceful residential living',
    image: '/county-naivasha.png',
    properties: 42,
  },
  {
    name: 'Mombasa',
    county: 'Mombasa',
    description: 'Coastal paradise with luxury beachfront properties',
    image: '/property-mombasa-1.png',
    properties: 67,
  },
  {
    name: 'Kisumu',
    county: 'Kisumu',
    description: 'Lake city with emerging real estate opportunities',
    image: '/property-nakuru-1.png',
    properties: 35,
  },
  {
    name: 'Karen',
    county: 'Nairobi',
    description: 'Prestigious Nairobi suburb with exclusive estates',
    image: '/property-karen-1.png',
    properties: 78,
  },
]

export function FeaturedCounties() {
  return (
    <section id="counties" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Explore Properties by County
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Browse our extensive listings across Kenya&apos;s premier locations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COUNTIES.map((county) => (
            <div key={county.name} className="group">
              <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                <Image
                  src={county.image}
                  alt={county.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end">
                  <div className="p-6 w-full">
                    <h3 className="text-2xl font-bold text-white mb-2">{county.name}</h3>
                    <p className="text-white/90 text-sm mb-3">{county.properties} properties</p>
                  </div>
                </div>
              </div>
              <p className="text-foreground/70 mb-4 text-sm">{county.description}</p>
              <Link href={`/properties?county=${county.county}`}>
                <Button 
                  variant="outline"
                  className="w-full border-black text-black hover:bg-black hover:text-white"
                >
                  View Properties
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
