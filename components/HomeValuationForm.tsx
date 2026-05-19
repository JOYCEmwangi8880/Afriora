'use client'

import { useCallback, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { AlertCircle, CheckCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

export function HomeValuationForm() {
  const [formData, setFormData] = useState({
    propertyType: '',
    bedrooms: '',
    bathrooms: '',
    squareMeters: '',
    location: '',
    yearBuilt: '',
    condition: '',
    features: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }, [])

  const handleSelectChange = useCallback((name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 5000)
    }, 1500)
  }

  return (
    <div className="max-w-4xl mx-auto">
      {submitted && (
        <Alert className="mb-6 border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            Thank you! Your valuation request has been submitted. We'll contact you within 24 hours with an estimated property value.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid md:grid-cols-3 gap-8">
        {/* Form */}
        <Card className="md:col-span-2 p-8">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Property Details</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Property Type */}
            <div>
              <Label htmlFor="propertyType">Property Type *</Label>
              <Select value={formData.propertyType} onValueChange={(value) => handleSelectChange('propertyType', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select property type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="land">Land</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="multi-unit">Multi-Unit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Bedrooms and Bathrooms */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bedrooms">Bedrooms</Label>
                <Input
                  id="bedrooms"
                  name="bedrooms"
                  type="number"
                  min="0"
                  value={formData.bedrooms}
                  onChange={handleChange}
                  placeholder="0"
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="bathrooms">Bathrooms</Label>
                <Input
                  id="bathrooms"
                  name="bathrooms"
                  type="number"
                  min="0"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  placeholder="0"
                  className="mt-2"
                />
              </div>
            </div>

            {/* Square Meters */}
            <div>
              <Label htmlFor="squareMeters">Square Meters *</Label>
              <Input
                id="squareMeters"
                name="squareMeters"
                type="number"
                min="0"
                value={formData.squareMeters}
                onChange={handleChange}
                placeholder="e.g., 150"
                className="mt-2"
              />
            </div>

            {/* Location */}
            <div>
              <Label htmlFor="location">Location/County *</Label>
              <Select value={formData.location} onValueChange={(value) => handleSelectChange('location', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nairobi">Nairobi</SelectItem>
                  <SelectItem value="mombasa">Mombasa</SelectItem>
                  <SelectItem value="nakuru">Nakuru</SelectItem>
                  <SelectItem value="kisumu">Kisumu</SelectItem>
                  <SelectItem value="kiambu">Kiambu</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Year Built */}
            <div>
              <Label htmlFor="yearBuilt">Year Built</Label>
              <Input
                id="yearBuilt"
                name="yearBuilt"
                type="number"
                min="1950"
                max={new Date().getFullYear()}
                value={formData.yearBuilt}
                onChange={handleChange}
                placeholder={new Date().getFullYear().toString()}
                className="mt-2"
              />
            </div>

            {/* Condition */}
            <div>
              <Label htmlFor="condition">Property Condition</Label>
              <Select value={formData.condition} onValueChange={(value) => handleSelectChange('condition', value)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excellent">Excellent</SelectItem>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="average">Average</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                  <SelectItem value="needs-renovation">Needs Renovation</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Special Features */}
            <div>
              <Label htmlFor="features">Special Features</Label>
              <Textarea
                id="features"
                name="features"
                value={formData.features}
                onChange={handleChange}
                placeholder="e.g., Swimming pool, Garden, Parking, Security features..."
                className="mt-2 resize-none"
                rows={4}
              />
            </div>

            {/* Contact Information */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Your Contact Information</h3>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="contactName">Full Name *</Label>
                  <Input
                    id="contactName"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contactEmail">Email *</Label>
                  <Input
                    id="contactEmail"
                    name="contactEmail"
                    type="email"
                    value={formData.contactEmail}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contactPhone">Phone Number</Label>
                  <Input
                    id="contactPhone"
                    name="contactPhone"
                    type="tel"
                    value={formData.contactPhone}
                    onChange={handleChange}
                    placeholder="+254 7XX XXX XXX"
                    className="mt-2"
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={loading}>
              {loading ? 'Submitting...' : 'Get Free Valuation'}
            </Button>
          </form>
        </Card>

        {/* Info Sidebar */}
        <div className="space-y-6">
          <Card className="p-6 bg-primary/5 border-primary/20">
            <h3 className="font-bold text-foreground mb-3">Why Get a Valuation?</h3>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li>✓ Understand your property's market value</li>
              <li>✓ Make informed selling decisions</li>
              <li>✓ Support refinancing or mortgage applications</li>
              <li>✓ Plan investment strategies</li>
              <li>✓ Settle estate matters fairly</li>
            </ul>
          </Card>

          <Card className="p-6 bg-accent/10 border-accent/20">
            <h3 className="font-bold text-foreground mb-3">Our Process</h3>
            <ol className="space-y-3 text-sm text-foreground/80">
              <li><span className="font-semibold">1.</span> Submit property details</li>
              <li><span className="font-semibold">2.</span> Expert analysis by our team</li>
              <li><span className="font-semibold">3.</span> Receive detailed report</li>
              <li><span className="font-semibold">4.</span> Consultation with our agent</li>
            </ol>
          </Card>

          <Card className="p-6 border-green-200 bg-green-50">
            <p className="text-sm text-green-900">
              <AlertCircle className="w-4 h-4 inline mr-2" />
              Our valuations are <span className="font-semibold">free and confidential</span>
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
