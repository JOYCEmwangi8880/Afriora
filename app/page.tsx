import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { FeaturedProperties } from '@/components/FeaturedProperties'
import { FeaturedCounties } from '@/components/FeaturedCounties'
import { Testimonials } from '@/components/Testimonials'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <FeaturedProperties />
      <FeaturedCounties />
      
      {/* Real Estate Services Section */}
      <section className="bg-white px-6 py-16 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-primary text-center mb-12">Real Estate Services</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sell a Home */}
            <div className="text-center p-8 rounded-lg border border-gray-200 hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-primary mb-4">Sell a Home</h3>
              <p className="text-foreground mb-6">
                Get maximum value for your property with our expert marketing and negotiation strategies.
              </p>
              <Link href="/contact">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Buy a Home */}
            <div className="text-center p-8 rounded-lg border border-gray-200 hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-primary mb-4">Buy a Home</h3>
              <p className="text-foreground mb-6">
                Find your perfect property with personalized guidance through every step of the process.
              </p>
              <Link href="/properties">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  Browse Properties
                </Button>
              </Link>
            </div>

            {/* Home Valuation */}
            <div className="text-center p-8 rounded-lg border border-gray-200 hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-primary mb-4">Home Valuation</h3>
              <p className="text-foreground mb-6">
                Get a fast and free property valuation from our real estate experts.
              </p>
              <Link href="/contact">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  Get Valuation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-50 px-6 py-16 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-primary text-center mb-12">Why Choose Afriora?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-xl">✓</span>
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">Expert Knowledge</h3>
              <p className="text-sm text-foreground">
                Deep expertise in Kenya's diverse real estate market across all major counties.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-xl">✓</span>
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">Trusted Service</h3>
              <p className="text-sm text-foreground">
                Transparency and client satisfaction in every transaction.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-xl">✓</span>
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">Market Reports</h3>
              <p className="text-sm text-foreground">
                Access detailed market analysis and property insights.
              </p>
            </div>

            <div>
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-xl">✓</span>
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">Modern Technology</h3>
              <p className="text-sm text-foreground">
                Latest tools for property showcase and seamless transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary px-6 py-16 text-white sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Work with Us?</h2>
          <p className="text-lg text-white/90 mb-8">
            Whether you&apos;re buying, selling, or investing, we&apos;re here to help you achieve your real estate goals.
          </p>
          <Link href="/contact">
            <Button className="bg-white text-primary hover:bg-gray-100 font-semibold px-8 py-3">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      <Testimonials />

      <Footer />
    </main>
  )
}
