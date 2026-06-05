import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { FeaturedProperties } from '@/components/FeaturedProperties'
import { FeaturedCounties } from '@/components/FeaturedCounties'
import { NeighborhoodCard } from '@/components/NeighborhoodCard'
import { neighborhoods } from '@/lib/data/neighborhoods'
// import { AgentProfile } from '@/components/AgentProfile'
import { Testimonials } from '@/components/Testimonials'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Search, Home as HomeIcon, Mail, Bell, Calendar, User, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { getAllBlogPosts } from '@/lib/data/blog-posts'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />

     
     

     {/* Quick Actions Section */}
<section className="py-28 bg-white">
  <div className="max-w-7xl mx-auto px-6 sm:px-8">
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {/* CARD 1 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-10 text-foreground transition hover:shadow-lg hover:-translate-y-1">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-white mb-6">
          <Search className="w-7 h-7" />
        </div>

        <h3 className="text-2xl font-bold mb-4 text-black">
          START YOUR SEARCH
        </h3>

        <p className="text-gray-600 mb-6 leading-relaxed">
          Search for your perfect home. Save your search and receive notifications when new listings match your criteria.
        </p>

        <Link href="/search">
          <Button className="bg-black text-white hover:bg-gray-800">
            Search Now
          </Button>
        </Link>
      </div>

      {/* CARD 2 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-10 text-foreground transition hover:shadow-lg hover:-translate-y-1">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-white mb-6">
          <HomeIcon className="w-7 h-7" />
        </div>

        <h3 className="text-2xl font-bold mb-4 text-black">
          YOUR HOME'S VALUE
        </h3>

        <p className="text-gray-600 mb-6 leading-relaxed">
          Trust the sale of your home to a trusted partner. Our experts guide you through every step of the process.
        </p>

        <Link href="/home-valuation">
          <Button className="bg-black text-white hover:bg-gray-800">
            Get Valuation
          </Button>
        </Link>
      </div>

      {/* CARD 3 */}
      <div className="rounded-2xl border border-gray-200 bg-white p-10 text-foreground transition hover:shadow-lg hover:-translate-y-1">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-white mb-6">
          <Mail className="w-7 h-7" />
        </div>

        <h3 className="text-2xl font-bold mb-4 text-black">
          CONTACT US TODAY
        </h3>

        <p className="text-gray-600 mb-6 leading-relaxed">
          We are committed to providing the best service to buyers and sellers. Our team is ready to help you.
        </p>

        <Link href="/contact">
          <Button className="bg-black text-white hover:bg-gray-800">
            Contact Us
          </Button>
        </Link>
      </div>

    </div>
  </div>
</section>

      <FeaturedProperties />
      <FeaturedCounties />
      
      {/* Featured Neighborhoods Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Explore Premier Communities
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Discover detailed guides to Kenya's most desirable neighborhoods with market insights, amenities, schools, and investment data.
            </p>
            <Link href="/neighborhoods">
              <Button className="bg-primary text-white hover:bg-primary/90">
                View All Communities
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {neighborhoods.slice(0, 3).map((neighborhood) => (
              <NeighborhoodCard key={neighborhood.id} neighborhood={neighborhood} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Agent Profile Section */}
      {/* <AgentProfile /> */}
      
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

      {/* Blog Preview Section */}
      <BlogPreviewSection />
      
      {/* Email Alerts CTA */}
      <section className="bg-gradient-to-r from-primary/90 to-primary px-6 py-16 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="flex items-center justify-center mb-4">
            <Bell className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated with Property Alerts</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Get personalized listing alerts delivered directly to your inbox. Be the first to know about new properties that match your criteria.
          </p>
          <Link href="/email-alerts">
            <Button className="bg-white text-primary hover:bg-gray-100 font-semibold px-8 py-3 text-lg">
              Sign Up for Alerts
            </Button>
          </Link>
        </div>
      </section>

      <Testimonials />

      {/* Referral Program CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-blue-200 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div>
                <Badge className="bg-blue-100 text-blue-800 mb-4" variant="outline">
                  New Feature
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Earn with Our Referral Program
                </h2>
                <p className="text-lg text-foreground/70 mb-6">
                  Share Afriora Homes with your network and earn KES 5,000 for every successful referral. Your friends also get a discount!
                </p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <ArrowRight className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span className="text-foreground">Unlimited earning potential</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <ArrowRight className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span className="text-foreground">Easy sharing via WhatsApp, Email & more</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <ArrowRight className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span className="text-foreground">Real-time tracking dashboard</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/referral/join">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                      Join Program
                    </Button>
                  </Link>
                  <Link href="/referral">
                    <Button variant="outline" className="border-blue-300 text-blue-600 hover:bg-blue-50 px-8">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Visual */}
              <div className="hidden md:block">
                <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                      <span className="font-semibold">Your Earnings</span>
                      <span className="text-2xl font-bold">KES 50,000</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                      <span className="font-semibold">Active Referrals</span>
                      <span className="text-2xl font-bold">10</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                      <span className="font-semibold">Your Rank</span>
                      <span className="text-2xl font-bold">#23</span>
                    </div>
                    <p className="text-sm text-white/80 pt-4 border-t border-white/20">
                      Start sharing today and watch your earnings grow!
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function BlogPreviewSection() {
  const posts = getAllBlogPosts()
  const featuredPosts = posts.slice(0, 3)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Latest Real Estate Insights
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Stay informed with expert tips, market trends, and buying/selling strategies
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {featuredPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden hover:shadow-lg transition flex flex-col">
              <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <span className="text-5xl">
                  {post.category === 'Investment' && '💼'}
                  {post.category === 'Buying' && '🏠'}
                  {post.category === 'Valuation' && '💰'}
                  {post.category === 'Market Trends' && '📈'}
                  {post.category === 'Selling' && '🔑'}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs font-semibold mb-3 w-fit">
                  {post.category}
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-foreground/70 text-sm mb-4 line-clamp-2 flex-grow">
                  {post.excerpt}
                </p>

                <div className="flex gap-4 text-xs text-foreground/60 mb-4">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime} min
                  </div>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground gap-2">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/blog">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
