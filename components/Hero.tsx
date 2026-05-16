'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export function Hero() {
  return (
    <section 
      className="relative w-full h-96 sm:h-[500px] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: 'url(/hero-background.jpg)',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-balance">
            Your Home, Our Commitment
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto text-pretty">
            Discover premium residential properties across Kenya&apos;s finest locations
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">County</label>
              <Select defaultValue="all">
                <SelectTrigger className="bg-white border border-gray-300">
                  <SelectValue placeholder="All Counties" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Counties</SelectItem>
                  <SelectItem value="nairobi">Nairobi</SelectItem>
                  <SelectItem value="nakuru">Nakuru</SelectItem>
                  <SelectItem value="naivasha">Naivasha</SelectItem>
                  <SelectItem value="mombasa">Mombasa</SelectItem>
                  <SelectItem value="kisumu">Kisumu</SelectItem>
                  <SelectItem value="karen">Karen</SelectItem>
                  <SelectItem value="westlands">Westlands</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">Property Type</label>
              <Select defaultValue="all">
                <SelectTrigger className="bg-white border border-gray-300">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="home">Home</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">Min Price</label>
              <Select defaultValue="all">
                <SelectTrigger className="bg-white border border-gray-300">
                  <SelectValue placeholder="No Limit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">No Limit</SelectItem>
                  <SelectItem value="10m">KES 10M+</SelectItem>
                  <SelectItem value="25m">KES 25M+</SelectItem>
                  <SelectItem value="50m">KES 50M+</SelectItem>
                  <SelectItem value="75m">KES 75M+</SelectItem>
                  <SelectItem value="100m">KES 100M+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-foreground mb-2">Max Price</label>
              <Select defaultValue="all">
                <SelectTrigger className="bg-white border border-gray-300">
                  <SelectValue placeholder="No Limit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">No Limit</SelectItem>
                  <SelectItem value="25m">KES 25M</SelectItem>
                  <SelectItem value="50m">KES 50M</SelectItem>
                  <SelectItem value="75m">KES 75M</SelectItem>
                  <SelectItem value="100m">KES 100M</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Link href="/properties" className="w-full">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold h-10">
                  Advanced Search
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
