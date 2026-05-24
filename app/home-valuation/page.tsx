import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { HomeValuationForm } from '@/components/HomeValuationForm'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function HomeValuation() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white px-6 py-16 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">What's Your Home Worth?</h1>
          <p className="text-xl text-white/90 mb-6 max-w-2xl">
            Get a professional, data-driven estimate of your property's market value. Our valuations are based on current market conditions and recent comparable sales.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/home-valuation#form">
              <Button className="bg-white text-primary hover:bg-gray-100 px-6">
                Get Started
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-6">
                Schedule Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Why Professional Valuation Matters</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="font-bold mb-2 text-foreground">Accurate Pricing</h3>
              <p className="text-sm text-foreground/70">
                Set the right price to attract buyers quickly and maximize returns.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🏦</span>
              </div>
              <h3 className="font-bold mb-2 text-foreground">Mortgage Support</h3>
              <p className="text-sm text-foreground/70">
                Professional appraisals required by lenders for refinancing and purchases.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">💼</span>
              </div>
              <h3 className="font-bold mb-2 text-foreground">Investment Decisions</h3>
              <p className="text-sm text-foreground/70">
                Make informed decisions about property investments and acquisitions.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚖️</span>
              </div>
              <h3 className="font-bold mb-2 text-foreground">Estate Settlement</h3>
              <p className="text-sm text-foreground/70">
                Fair valuations for inheritance division and legal matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valuation Form Section */}
      <section id="form" className="px-6 py-16 sm:px-8 lg:px-12 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <HomeValuationForm />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="border-b pb-6">
              <h3 className="font-bold mb-2 text-foreground">How long does a valuation take?</h3>
              <p className="text-foreground/70">
                Most valuations are completed within 24-48 hours of submission. We'll contact you to confirm the information and complete any necessary inspections.
              </p>
            </div>

            <div className="border-b pb-6">
              <h3 className="font-bold mb-2 text-foreground">Is the valuation free?</h3>
              <p className="text-foreground/70">
                Yes! Our initial valuation estimates are completely free with no obligation. We charge for detailed professional appraisals only if required for official purposes.
              </p>
            </div>

            <div className="border-b pb-6">
              <h3 className="font-bold mb-2 text-foreground">What factors affect property value?</h3>
              <p className="text-foreground/70">
                Key factors include location, property size and condition, amenities, comparable sales, market trends, and access to services. Our experts analyze all these elements for accurate valuations.
              </p>
            </div>

            <div className="border-b pb-6">
              <h3 className="font-bold mb-2 text-foreground">Can I use this for tax purposes?</h3>
              <p className="text-foreground/70">
                Our estimates provide a good indication of value. For official tax purposes, you may need a formal certified appraisal. Contact us to discuss your specific needs.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2 text-foreground">Do you handle commercial properties?</h3>
              <p className="text-foreground/70">
                Yes! We provide valuations for residential, commercial, land, and multi-unit properties. Contact our team for commercial property inquiries.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
