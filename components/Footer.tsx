'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, X, Instagram, Linkedin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-primary font-bold">A</span>
              </div>
              <span className="text-2xl font-bold">Afriora</span>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Kenya&apos;s premier real estate platform for luxury residential properties.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="transition hover:opacity-80">
                <Facebook className="w-5 h-5" style={{ color: '#1877F2' }} />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="transition hover:opacity-80">
                <X className="w-5 h-5" style={{ color: '#000000' }} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="transition hover:opacity-80">
                <Instagram className="w-5 h-5" style={{ color: '#E1306C' }} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="transition hover:opacity-80">
                <Linkedin className="w-5 h-5" style={{ color: '#0A66C2' }} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/properties" className="hover:text-white transition">Properties</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-semibold mb-4">Featured Locations</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>Nairobi</li>
              <li>Nakuru</li>
              <li>Naivasha</li>
              <li>Mombasa</li>
              <li>Kisumu</li>
              <li>Karen & Westlands</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Information</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <a href="tel:+254769635954" className="hover:text-white transition">
                  +254 769 635 954
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <a href="mailto:joyce04mwangi@gmail.com" className="hover:text-white transition">
                  joyce04mwangi@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Nairobi, Kenya</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/80">
            <p>&copy; {currentYear} Afriora. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
