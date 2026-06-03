// ========================================
// FILE: components/Hero.tsx
// STATUS: MODIFIED
// COPIES TO: components/Hero.tsx
// ========================================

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
        <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl p-6 sm:p-8 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-xs font-semibold text-black mb-2 uppercase tracking-wide">Location</label>
              <Select defaultValue="all">
                <SelectTrigger className="bg-white border border-gray-300 h-12">
                  <SelectValue placeholder="All Locations" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="Karen">Karen</SelectItem>
                  <SelectItem value="Westlands">Westlands</SelectItem>
                  <SelectItem value="Kilimani">Kilimani</SelectItem>
                  <SelectItem value="Nakuru">Nakuru</SelectItem>
                  <SelectItem value="Mombasa">Mombasa</SelectItem>
                  <SelectItem value="Eldoret">Eldoret</SelectItem>
                  <SelectItem value="Kisumu">Kisumu</SelectItem>
                  <SelectItem value="Naivasha">Naivasha</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-black mb-2 uppercase tracking-wide">Bedrooms</label>
              <Select defaultValue="any">
                <SelectTrigger className="bg-white border border-gray-300 h-12">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="1">1+</SelectItem>
                  <SelectItem value="2">2+</SelectItem>
                  <SelectItem value="3">3+</SelectItem>
                  <SelectItem value="4">4+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-black mb-2 uppercase tracking-wide">Price Range</label>
              <Select defaultValue="all">
                <SelectTrigger className="bg-white border border-gray-300 h-12">
                  <SelectValue placeholder="Any Price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Price</SelectItem>
                  <SelectItem value="20m">Up to 20M</SelectItem>
                  <SelectItem value="40m">20M - 40M</SelectItem>
                  <SelectItem value="60m">40M - 60M</SelectItem>
                  <SelectItem value="100m">100M+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-black mb-2 uppercase tracking-wide">Bathrooms</label>
              <Select defaultValue="any">
                <SelectTrigger className="bg-white border border-gray-300 h-12">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="1">1+</SelectItem>
                  <SelectItem value="2">2+</SelectItem>
                  <SelectItem value="3">3+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Link href="/search" className="w-full">
              <Button className="w-full bg-black hover:bg-gray-800 text-white font-semibold h-12 gap-2">
                <Search className="w-5 h-5" />
                Search
              </Button>
            </Link>
          </div>

          <div className="mt-4 text-center">
            <Link href="/properties" className="text-xs text-black hover:text-gray-600 font-semibold tracking-wide uppercase">
              BROWSE ALL PROPERTIES →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
