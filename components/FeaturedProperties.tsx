'use client'

import { PropertyCard } from './PropertyCard'
import { properties} from '@/lib/properties'

export function FeaturedProperties() {

  const FEATURED_PROPERTIES = properties.filter(p => p.featured)

  return (
    <section id="properties" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Properties
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Discover our curated selection of premium properties across Kenya&apos;s most desirable locations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_PROPERTIES.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>
      </div>
    </section>
  )
}