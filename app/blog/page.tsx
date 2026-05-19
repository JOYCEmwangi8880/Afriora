import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getAllBlogPosts } from '@/lib/data/blog-posts'
import { Calendar, User, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Blog() {
  const posts = getAllBlogPosts()

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white px-6 py-16 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Real Estate Insights</h1>
          <p className="text-xl text-white/90 mb-6 max-w-2xl">
            Stay updated with the latest trends, tips, and strategies for buying, selling, and investing in Kenya's real estate market.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {posts.length > 0 && (
        <section className="px-6 py-16 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Featured Article</h2>
            
            <Card className="overflow-hidden hover:shadow-xl transition">
              <div className="grid md:grid-cols-2 gap-8 p-8">
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center min-h-64">
                  <span className="text-6xl">📰</span>
                </div>
                
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                      {posts[0].category}
                    </div>
                    <h3 className="text-3xl font-bold text-foreground mb-4">{posts[0].title}</h3>
                    <p className="text-foreground/70 mb-6 leading-relaxed">{posts[0].excerpt}</p>
                    
                    <div className="flex gap-6 text-sm text-foreground/60 mb-6">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {posts[0].author}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(posts[0].date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {posts[0].readTime} min read
                      </div>
                    </div>
                  </div>
                  
                  <Link href={`/blog/${posts[0].slug}`}>
                    <Button className="gap-2">
                      Read Article
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-foreground">Latest Articles</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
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
                  
                  <p className="text-foreground/70 text-sm mb-4 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex gap-4 text-xs text-foreground/60 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime} min
                    </span>
                  </div>
                  
                  <Link href={`/blog/${post.slug}`} className="mt-auto">
                    <Button variant="outline" className="w-full gap-2 border-primary text-primary hover:bg-primary/5">
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg text-white/90 mb-8">
            Subscribe to our newsletter for weekly real estate tips and market insights
          </p>
          <Link href="/email-alerts">
            <Button className="bg-white text-primary hover:bg-gray-100">
              Subscribe to Our Newsletter
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
