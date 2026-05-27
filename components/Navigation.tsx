'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AgentProfileIcon } from '@/components/AgentProfileIcon'
import { useState } from 'react'

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm w-full">
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-2xl font-bold text-primary hidden sm:inline">Afriora</span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-8 items-center">
              <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition">
                Home
              </Link>
              <Link href="/properties" className="text-sm font-medium text-foreground hover:text-primary transition">
                Properties
              </Link>
              <Link href="/neighborhoods" className="text-sm font-medium text-foreground hover:text-primary transition">
                Communities
              </Link>
              <Link href="/market-report" className="text-sm font-medium text-foreground hover:text-primary transition">
                Market
              </Link>
              <Link href="/blog" className="text-sm font-medium text-foreground hover:text-primary transition">
                Blog
              </Link>
              <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition">
                About
              </Link>
              <Link href="/contact" className="text-sm font-medium text-foreground hover:text-primary transition">
                Contact
              </Link>
            </div>
            
            {/* CTA Button & Agent Profile Icon */}
            <div className="hidden md:flex gap-4 items-center">
              <Link href="/contact">
                <Button className="bg-primary hover:bg-primary/90 text-white">
                  Get in Touch
                </Button>
              </Link>
              <AgentProfileIcon />
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative p-2 ml-2 focus:outline-none focus:ring-2 focus:ring-primary rounded"
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              style={{ zIndex: 100 }}
            >
              <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
                <div className={`w-6 h-0.5 bg-primary transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
                <div className={`w-6 h-0.5 bg-primary transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
                <div className={`w-6 h-0.5 bg-primary transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 w-screen shadow-lg" style={{ position: 'fixed', top: '64px', left: 0, right: 0, zIndex: 99 }}>
            <div className="px-4 py-3 space-y-0">
              <Link 
                href="/" 
                className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-gray-50 hover:text-primary transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/properties" 
                className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-gray-50 hover:text-primary transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Properties
              </Link>
              <Link 
                href="/neighborhoods" 
                className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-gray-50 hover:text-primary transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Communities
              </Link>
              <Link 
                href="/market-report" 
                className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-gray-50 hover:text-primary transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Market
              </Link>
              <Link 
                href="/blog" 
                className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-gray-50 hover:text-primary transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Blog
              </Link>
              <Link 
                href="/about" 
                className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-gray-50 hover:text-primary transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-gray-50 hover:text-primary transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="px-0 pt-3 pb-4 border-t border-gray-200 mt-2">
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block w-full">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

