'use client'

import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* About Hero */}
      <section className="bg-white px-6 py-16 sm:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
            About Afriora
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground">
            Afriora is Kenya's premier real estate platform, dedicated to connecting people with their dream homes across the country's most desirable locations.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gray-50 px-6 py-16 sm:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-primary">Our Mission</h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground">
            At Afriora, we believe that finding the perfect property should be effortless. Our mission is to provide transparent, professional real estate services that empower buyers, sellers, and investors to make confident decisions. We combine local expertise with modern technology to deliver exceptional results in Kenya's dynamic property market.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white px-6 py-16 sm:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-primary">Why Choose Afriora?</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold text-primary">Expert Knowledge</h3>
              <p className="mt-4 text-foreground">
                Our team has deep expertise in Kenya's real estate market across all major counties including Nairobi, Nakuru, Naivasha, Mombasa, and more.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary">Trusted Service</h3>
              <p className="mt-4 text-foreground">
                We prioritize transparency and client satisfaction in every transaction, building long-term relationships based on trust.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary">Comprehensive Solutions</h3>
              <p className="mt-4 text-foreground">
                From property valuation to market analysis, we provide complete real estate solutions for all your needs.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary">Latest Technology</h3>
              <p className="mt-4 text-foreground">
                We leverage modern technology to showcase properties effectively and streamline the entire buying and selling process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="bg-gray-50 px-6 py-16 sm:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-primary">Our Values</h2>
          <div className="mt-12 space-y-8">
            <div className="border-l-4 border-accent pl-6">
              <h3 className="text-lg font-bold text-primary">Integrity</h3>
              <p className="mt-2 text-foreground">
                Honesty and transparency guide every interaction with our clients.
              </p>
            </div>
            <div className="border-l-4 border-accent pl-6">
              <h3 className="text-lg font-bold text-primary">Excellence</h3>
              <p className="mt-2 text-foreground">
                We strive for excellence in every property presentation and client service.
              </p>
            </div>
            <div className="border-l-4 border-accent pl-6">
              <h3 className="text-lg font-bold text-primary">Community Focus</h3>
              <p className="mt-2 text-foreground">
                We understand each Kenyan community and provide localized expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
