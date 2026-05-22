'use client'

import { useState } from 'react'
import { User, Phone, Mail, Video, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function AgentProfileIcon() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Agent Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white hover:bg-primary/90 transition cursor-pointer"
        title="Agent Profile"
      >
        <User className="w-5 h-5" />
      </button>

      {/* Modal/Dropdown */}
      {isOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal */}
          <div className="absolute top-20 right-6 z-50 bg-white rounded-lg shadow-2xl border border-gray-200 w-96 max-w-[calc(100vw-2rem)]">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-bold text-foreground">Meet Your Agent</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Agent Info */}
            <div className="p-6 space-y-6">
              {/* Agent Card */}
              <div className="text-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-3xl font-bold text-primary">JM</span>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-1">Joyce Mwangi</h4>
                <p className="text-sm text-primary font-semibold mb-4">REALTOR®</p>
                <p className="text-xs text-foreground/60 space-y-1">
                  <span className="block">Licensed Real Estate Agent</span>
                  <span className="block">Kenya's Premium Real Estate Markets</span>
                </p>
              </div>

              {/* Contact Options */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                {/* Phone Call */}
                <a
                  href="tel:+254769635954"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200">
                    <Phone className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground">Call</p>
                    <p className="text-xs text-foreground/60">+254 769 635 954</p>
                  </div>
                </a>

                {/* Virtual Meeting */}
                <Link
                  href="/contact"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition group cursor-pointer"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-200">
                    <Video className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground">Virtual Meeting</p>
                    <p className="text-xs text-foreground/60">Schedule a video call</p>
                  </div>
                </Link>

                {/* Email */}
                <a
                  href="mailto:joyce04mwangi@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center group-hover:bg-purple-200">
                    <Mail className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground">Email</p>
                    <p className="text-xs text-foreground/60">joyce04mwangi@gmail.com</p>
                  </div>
                </a>
              </div>

              {/* CTA Button */}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
              >
                <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
