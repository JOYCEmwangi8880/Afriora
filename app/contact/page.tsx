'use client'

import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { sendEmail } from '@/src/lib/mail'

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')

    try {
      const result = await sendEmail(
        new FormData(e.currentTarget)
      )

      if (result.success) {
        setMessage(
          "Message sent successfully! We'll get back to you soon."
        )

        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        })

        setTimeout(() => {
          setMessage('')
        }, 5000)
      } else {
        setMessage(
          result.error ||
            'Failed to send message. Please try again.'
        )
      }
    } catch (error) {
      console.error('Form submission error:', error)

      setMessage(
        'An error occurred. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Contact Hero */}
      <section className="bg-gradient-to-r from-primary to-primary/80 px-6 py-16 text-white sm:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Get in Touch
          </h1>

          <p className="mt-6 text-lg text-white/90">
            Have questions about properties or real
            estate services? We'd love to hear from
            you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-6 py-16 sm:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-primary">
                Send us a Message
              </h2>

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-6"
              >
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-foreground">
                      Full Name *
                    </label>

                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="mt-2"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground">
                      Email Address *
                    </label>

                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-2"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground">
                    Phone Number *
                  </label>

                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="mt-2"
                    placeholder="+254 7XX XXX XXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground">
                    Subject *
                  </label>

                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="mt-2"
                    placeholder="Property inquiry, valuation request, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground">
                    Message *
                  </label>

                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="mt-2"
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                  />
                </div>

                {message && (
                  <div
                    className={`rounded-lg p-4 text-sm ${
                      message.includes(
                        'successfully'
                      )
                        ? 'bg-green-50 text-green-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {message}
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white hover:bg-primary/90 sm:w-auto"
                >
                  {loading
                    ? 'Sending...'
                    : 'Send Message'}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="rounded-lg bg-gray-50 p-8">
              <h3 className="text-xl font-bold text-primary">
                Contact Information
              </h3>

              <div className="mt-8 space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground">
                    Agent
                  </h4>

                  <p className="mt-2 text-foreground">
                    Joyce Mwangi
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground">
                    Phone
                  </h4>

                  <a
                    href="tel:+254769635954"
                    className="mt-2 block text-accent hover:underline"
                  >
                    +254 769 635 954
                  </a>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground">
                    Email
                  </h4>

                  <a
                    href="mailto:joyce04mwangi@gmail.com"
                    className="mt-2 block text-accent hover:underline"
                  >
                    joyce04mwangi@gmail.com
                  </a>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground">
                    Service Areas
                  </h4>

                  <p className="mt-2 text-sm text-foreground">
                    Nairobi, Nakuru, Naivasha,
                    Mombasa, Kisumu, Karen,
                    Westlands, and surrounding
                    areas
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-foreground">
                    Response Time
                  </h4>

                  <p className="mt-2 text-sm text-foreground">
                    We typically respond within 24
                    business hours
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Section */}
      <section className="bg-primary px-6 py-16 text-white sm:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold">
            Prefer Direct Contact?
          </h2>

          <p className="mt-4 text-white/90">
            You can reach Joyce Mwangi directly via
            phone or email
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a
              href="tel:+254769635954"
              className="inline-block rounded-lg bg-white px-8 py-3 font-semibold text-primary hover:bg-gray-100"
            >
              Call Now
            </a>

            <a
              href="mailto:joyce04mwangi@gmail.com"
              className="inline-block rounded-lg border-2 border-white px-8 py-3 font-semibold text-white hover:bg-white/10"
            >
              Send Email
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}