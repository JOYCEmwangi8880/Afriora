'use client'

import { PropertyCard } from './PropertyCard'

const FEATURED_PROPERTIES = [
  {
    id: '1',
    title: 'Modern Luxury Home in Nairobi',
    location: 'Nairobi - Karen',
    price: 45_000_000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 5500,
    image: '/property-karen-1.jpg',
    featured: true,
  },
  {
    id: '2',
    title: 'Contemporary Villa with Pool',
    location: 'Nakuru',
    price: 28_000_000,
    bedrooms: 5,
    bathrooms: 4,
    sqft: 6200,
    image: '/property-nakuru-1.jpg',
    featured: true,
  },
  {
    id: '3',
    title: 'Elegant Townhouse in Westlands',
    location: 'Nairobi - Westlands',
    price: 35_000_000,
    bedrooms: 3,
    bathrooms: 3,
    sqft: 3800,
    image: '/property-westlands-1.jpg',
    featured: true,
  },
  {
    id: '4',
    title: 'Scenic Lakeside Property',
    location: 'Naivasha',
    price: 22_000_000,
    bedrooms: 4,
    bathrooms: 2,
    sqft: 4200,
    image: '/property-naivasha-1.jpg',
    featured: false,
  },
  {
    id: '5',
    title: 'Modern City Apartment',
    location: 'Nairobi - CBD',
    price: 18_000_000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 2100,
    image: '/property-nairobi-1.jpg',
    featured: false,
  },
  {
    id: '6',
    title: 'Beachfront Luxury Villa',
    location: 'Mombasa',
    price: 55_000_000,
    bedrooms: 5,
    bathrooms: 4,
    sqft: 7500,
    image: '/property-mombasa-1.jpg',
    featured: true,
  },
]

export function FeaturedProperties() {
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
