'use client'

import { useParams } from 'next/navigation'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getBlogPostBySlug, getRecentBlogPosts } from '@/lib/data/blog-posts'
import { Calendar, User, Clock, ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function BlogPost() {
  const params = useParams()
  const slug = params.slug as string
  const post = getBlogPostBySlug(slug)
  const recentPosts = getRecentBlogPosts(3)

  if (!post) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
            <Link href="/blog">
              <Button>Back to Blog</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white px-6 py-12 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <Link href="/blog" className="text-white/80 hover:text-white flex items-center gap-2 mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
          
          <div className="inline-block px-3 py-1 bg-white/20 text-white rounded-full text-sm font-semibold mb-4">
            {post.category}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
          
          <div className="flex flex-wrap gap-6 text-white/90">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              {post.author}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              {new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              {post.readTime} min read
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 py-16 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <article className="prose prose-lg max-w-none">
            {post.content.split('\n\n').map((paragraph, idx) => {
              // Check if it's a heading
              if (paragraph.startsWith('##')) {
                return (
                  <h2 key={idx} className="text-2xl font-bold text-foreground mt-8 mb-4">
                    {paragraph.replace('## ', '')}
                  </h2>
                )
              }
              // Check if it's a list item
              if (paragraph.startsWith('- ')) {
                return (
                  <ul key={idx} className="list-disc list-inside space-y-2 text-foreground/80 mb-4">
                    {paragraph.split('\n').map((item, i) => (
                      <li key={i}>{item.replace('- ', '')}</li>
                    ))}
                  </ul>
                )
              }
              // Check if it's a numbered list
              if (paragraph.match(/^\d+\./)) {
                return (
                  <ol key={idx} className="list-decimal list-inside space-y-2 text-foreground/80 mb-4">
                    {paragraph.split('\n').map((item, i) => (
                      <li key={i}>{item.replace(/^\d+\.\s/, '')}</li>
                    ))}
                  </ol>
                )
              }
              // Regular paragraph
              return (
                <p key={idx} className="text-foreground/80 leading-relaxed mb-4">
                  {paragraph}
                </p>
              )
            })}
          </article>
        </div>
      </section>

      {/* Author Card */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8">
            <h3 className="text-xl font-bold text-foreground mb-4">About the Author</h3>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                {post.author.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-foreground">{post.author}</h4>
                <p className="text-foreground/70 text-sm">
                  Real estate expert with extensive knowledge of Kenya's property market. Passionate about helping clients make informed decisions.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Related Articles */}
      {recentPosts.length > 0 && (
        <section className="px-6 py-16 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-foreground">Related Articles</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {recentPosts.map((relatedPost) => (
                <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition h-full">
                    <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                      <span className="text-4xl">
                        {relatedPost.category === 'Investment' && '💼'}
                        {relatedPost.category === 'Buying' && '🏠'}
                        {relatedPost.category === 'Valuation' && '💰'}
                        {relatedPost.category === 'Market Trends' && '📈'}
                        {relatedPost.category === 'Selling' && '🔑'}
                      </span>
                    </div>
                    
                    <div className="p-6">
                      <div className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs font-semibold mb-2">
                        {relatedPost.category}
                      </div>
                      
                      <h3 className="font-bold text-foreground mb-2 line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      
                      <p className="text-sm text-foreground/70 line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                      
                      <div className="flex gap-4 text-xs text-foreground/60 mt-4">
                        <span>{new Date(relatedPost.date).toLocaleDateString()}</span>
                        <span>{relatedPost.readTime} min read</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-6 py-16 sm:px-8 lg:px-12 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Real Estate Journey?</h2>
          <p className="text-lg text-white/90 mb-8">
            Explore our properties and connect with our expert agents
          </p>
          <Link href="/properties">
            <Button className="bg-white text-primary hover:bg-gray-100">
              Browse Properties
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
