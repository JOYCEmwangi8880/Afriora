'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search } from 'lucide-react'

export function Hero() {
  return (
    <section 
      className="relative w-full h-screen max-h-[600px] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: 'url(/hero-background.jpg)',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/35"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 text-center">
        <div className="mb-12">
          <p className="text-lg text-white/90 mb-3 tracking-widest font-light">
            JOYCE MWANGI, REALTOR®
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
            AFRIORA HOMES
          </h1>
          <p className="text-xl text-white/95 mb-12 font-light tracking-wide">
            YOUR HOME. MY COMMITMENT.
          </p>
        </div>

        {/* Search Bar - Compact Version */}
        <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl p-6 sm:p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-2 uppercase tracking-wide">Location</label>
              <Input 
                placeholder="Enter Cities or Areas" 
                className="bg-white border border-gray-300 h-12"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-2 uppercase tracking-wide">Price Range</label>
              <Select defaultValue="any">
                <SelectTrigger className="bg-white border border-gray-300 h-12">
                  <SelectValue placeholder="Any Price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any Price</SelectItem>
                  <SelectItem value="10m">KES 10M+</SelectItem>
                  <SelectItem value="25m">KES 25M+</SelectItem>
                  <SelectItem value="50m">KES 50M+</SelectItem>
                  <SelectItem value="75m">KES 75M+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-2 uppercase tracking-wide">Beds & Baths</label>
              <Select defaultValue="any">
                <SelectTrigger className="bg-white border border-gray-300 h-12">
                  <SelectValue placeholder="Any Beds, Any Baths" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any Beds, Any Baths</SelectItem>
                  <SelectItem value="1b">1 Bedroom</SelectItem>
                  <SelectItem value="2b">2 Bedrooms</SelectItem>
                  <SelectItem value="3b">3+ Bedrooms</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Link href="/search" className="w-full">
              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold h-12 gap-2">
                <Search className="w-5 h-5" />
                Search
              </Button>
            </Link>
          </div>

          <div className="mt-4 text-center">
            <Link href="/search" className="text-xs text-primary hover:text-primary/80 font-semibold tracking-wide uppercase">
              ADDITIONAL SEARCH OPTIONS →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
