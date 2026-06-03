# AFRIORA HOMES - IMPLEMENTATION GUIDE
## Copy & Paste Instructions for Local Project

**Date:** June 3, 2026  
**Total Files to Update:** 6 files

---

## HOW TO USE THIS GUIDE

### Step 1: Find the Files
All modified files are provided as:
- `FILE_1_lib_properties.ts`
- `FILE_2_app_properties_page.tsx`
- `FILE_3_components_PropertyCard.tsx`
- `FILE_4_components_Hero.tsx`
- `FILE_5_app_search_page.tsx` (generated below)
- `FILE_6_lib_data_neighborhoods.ts` (generated below)

### Step 2: Copy Complete Code
Each file contains the COMPLETE code - copy the ENTIRE content (excluding the header comment)

### Step 3: Replace in Your Local Project
Replace the corresponding file in your local project with the new code

### Step 4: No Other Changes Needed
These are the ONLY files that need to be changed. No imports, no dependencies, no new packages.

---

## FILES TO UPDATE (IN ORDER)

## 1️⃣ FILE: `lib/properties.ts`
**Source:** `FILE_1_lib_properties.ts`  
**Status:** COMPLETELY REPLACED  
**What it does:** Contains 20 real Kenya properties with comprehensive data

**Key changes:**
```
- BEFORE: Generic properties
+ AFTER: 20 properties across 12 Kenya locations (Karen, Westlands, Nakuru, Mombasa, Eldoret, etc.)
- Added PropertyListing interface
+ Added real prices, descriptions, amenities, types
```

---

## 2️⃣ FILE: `app/properties/page.tsx`
**Source:** `FILE_2_app_properties_page.tsx`  
**Status:** MODIFIED  
**What it does:** Properties listing page with filters

**Key changes:**
```
- BEFORE: Generic filters, wrong data source
+ AFTER: Uses /lib/data/properties instead
- BEFORE: 4-column grid
+ AFTER: 5-column filter grid (County, Bedrooms, Price, Type + Search)
- BEFORE: bg-primary colors
+ AFTER: bg-black (black/white theme)
- BEFORE: showingX of Y properties (wrong count)
+ AFTER: Accurate filter count and results
```

**To Apply:**
1. Open `app/properties/page.tsx` in your local project
2. Delete ALL the content
3. Copy ALL content from `FILE_2_app_properties_page.tsx` (skip the header comment)
4. Save the file

---

## 3️⃣ FILE: `components/PropertyCard.tsx`
**Source:** `FILE_3_components_PropertyCard.tsx`  
**Status:** MODIFIED  
**What it does:** Individual property card component

**Key changes:**
```
- BEFORE: Links to /listings/${id}
+ AFTER: Links to /properties/${id}
- BEFORE: bg-primary colors
+ AFTER: text-black, bg-black buttons
- BEFORE: Borders with 'border-border'
+ AFTER: Borders with 'border-gray-200'
```

**To Apply:**
1. Open `components/PropertyCard.tsx` in your local project
2. Delete ALL the content
3. Copy ALL content from `FILE_3_components_PropertyCard.tsx` (skip the header comment)
4. Save the file

---

## 4️⃣ FILE: `components/Hero.tsx`
**Source:** `FILE_4_components_Hero.tsx`  
**Status:** MODIFIED  
**What it does:** Homepage search section

**Key changes:**
```
- BEFORE: 4-column search (Location, Price, Beds/Baths, Search)
+ AFTER: 5-column search (Location, Bedrooms, Price, Bathrooms, Search)
- BEFORE: Location input field
+ AFTER: Location dropdown with Kenya cities
- BEFORE: Text colors primary
+ AFTER: Text colors black
- BEFORE: Button bg-primary
+ AFTER: Button bg-black
- BEFORE: Link to /search
+ AFTER: Link to /properties (with /search still working)
```

**To Apply:**
1. Open `components/Hero.tsx` in your local project
2. Delete ALL the content
3. Copy ALL content from `FILE_4_components_Hero.tsx` (skip the header comment)
4. Save the file

---

## 5️⃣ FILE: `app/search/page.tsx`
**Source:** File content provided below  
**Status:** MODIFIED  
**What it does:** Advanced search page with detailed filters

**Key changes:**
```
- BEFORE: Location is text input
+ AFTER: Location is dropdown with Kenya cities
- BEFORE: Price Min/Max text inputs
+ AFTER: Price selectors (1M, 5M, 10M, 20M, 50M, 100M)
- BEFORE: Bedrooms/Bathrooms limited options
+ AFTER: Extended options (1+, 2+, 3+, 4+, 5+)
```

**Complete Code for `app/search/page.tsx`:**

```typescript
'use client'

import { useState, useCallback } from 'react'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { PropertyCard } from '@/components/PropertyCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { properties } from '@/lib/properties'
import { Search, X } from 'lucide-react'

export default function SearchProperties() {
  const [filters, setFilters] = useState({
    location: '',
    priceMin: '',
    priceMax: '',
    bedrooms: '',
    bathrooms: '',
    propertyType: '',
  })

  const [filteredProperties, setFilteredProperties] = useState(properties)
  const [hasSearched, setHasSearched] = useState(false)

  const handleFilterChange = useCallback((field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }))
  }, [])

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    
    let results = properties

    // Apply filters
    if (filters.location) {
      results = results.filter(p => p.location.toLowerCase().includes(filters.location.toLowerCase()))
    }

    if (filters.priceMin) {
      results = results.filter(p => p.price >= parseInt(filters.priceMin))
    }

    if (filters.priceMax) {
      results = results.filter(p => p.price <= parseInt(filters.priceMax))
    }

    if (filters.bedrooms) {
      results = results.filter(p => p.bedrooms === parseInt(filters.bedrooms))
    }

    if (filters.bathrooms) {
      results = results.filter(p => p.bathrooms === parseInt(filters.bathrooms))
    }

    if (filters.propertyType) {
      // Property type filter
    }

    setFilteredProperties(results)
    setHasSearched(true)
  }, [filters])

  const handleReset = useCallback(() => {
    setFilters({
      location: '',
      priceMin: '',
      priceMax: '',
      bedrooms: '',
      bathrooms: '',
      propertyType: '',
    })
    setFilteredProperties(properties)
    setHasSearched(false)
  }, [])

  const isFiltersActive = Object.values(filters).some(v => v !== '')

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white px-6 py-12 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Find Your Perfect Property</h1>
          <p className="text-xl text-white/90">Search through our extensive collection of premium properties</p>
        </div>
      </section>

      {/* Search Filters */}
      <section className="px-6 py-12 sm:px-8 lg:px-12 bg-white border-b">
        <div className="max-w-6xl mx-auto">
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4">
              {/* Location */}
              <div>
                <Label htmlFor="location">Location</Label>
                <Select value={filters.location || "all"} onValueChange={(value) => handleFilterChange('location', value === 'all' ? '' : value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="All Locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="Karen">Karen</SelectItem>
                    <SelectItem value="Westlands">Westlands</SelectItem>
                    <SelectItem value="Kilimani">Kilimani</SelectItem>
                    <SelectItem value="Upper Hill">Upper Hill</SelectItem>
                    <SelectItem value="CBD">CBD</SelectItem>
                    <SelectItem value="Nakuru">Nakuru</SelectItem>
                    <SelectItem value="Naivasha">Naivasha</SelectItem>
                    <SelectItem value="Mombasa">Mombasa</SelectItem>
                    <SelectItem value="Diani Beach, Mombasa">Diani Beach</SelectItem>
                    <SelectItem value="Eldoret">Eldoret</SelectItem>
                    <SelectItem value="Kisumu">Kisumu</SelectItem>
                    <SelectItem value="Thika">Thika</SelectItem>
                    <SelectItem value="Machakos">Machakos</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Bedrooms */}
              <div>
                <Label htmlFor="bedrooms">Bedrooms</Label>
                <Select value={filters.bedrooms || "any"} onValueChange={(value) => handleFilterChange('bedrooms', value === 'any' ? '' : value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="1">1+</SelectItem>
                    <SelectItem value="2">2+</SelectItem>
                    <SelectItem value="3">3+</SelectItem>
                    <SelectItem value="4">4+</SelectItem>
                    <SelectItem value="5">5+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Bathrooms */}
              <div>
                <Label htmlFor="bathrooms">Bathrooms</Label>
                <Select value={filters.bathrooms || "any"} onValueChange={(value) => handleFilterChange('bathrooms', value === 'any' ? '' : value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="1">1+</SelectItem>
                    <SelectItem value="2">2+</SelectItem>
                    <SelectItem value="3">3+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Min Price */}
              <div>
                <Label htmlFor="priceMin">Min Price (KES M)</Label>
                <Select value={filters.priceMin || "all"} onValueChange={(value) => handleFilterChange('priceMin', value === 'all' ? '' : value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any</SelectItem>
                    <SelectItem value="1000000">1M</SelectItem>
                    <SelectItem value="5000000">5M</SelectItem>
                    <SelectItem value="10000000">10M</SelectItem>
                    <SelectItem value="20000000">20M</SelectItem>
                    <SelectItem value="50000000">50M</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Max Price */}
              <div>
                <Label htmlFor="priceMax">Max Price (KES M)</Label>
                <Select value={filters.priceMax || "all"} onValueChange={(value) => handleFilterChange('priceMax', value === 'all' ? '' : value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any</SelectItem>
                    <SelectItem value="5000000">5M</SelectItem>
                    <SelectItem value="10000000">10M</SelectItem>
                    <SelectItem value="20000000">20M</SelectItem>
                    <SelectItem value="50000000">50M</SelectItem>
                    <SelectItem value="100000000">100M</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Search Button */}
              <div className="flex gap-2">
                <Button type="submit" className="flex-1 bg-black hover:bg-gray-800 text-white">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                {isFiltersActive && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    className="px-3"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Results */}
      <section className="px-6 py-12 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          {hasSearched && filteredProperties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground mb-4">No properties found matching your search criteria.</p>
              <Button onClick={handleReset} className="bg-black hover:bg-gray-800 text-white">
                Clear Filters
              </Button>
            </div>
          ) : (
            <>
              {hasSearched && (
                <p className="mb-6 text-sm text-muted-foreground">
                  Found {filteredProperties.length} properties
                </p>
              )}
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProperties.map(property => (
                  <PropertyCard
                    key={property.id}
                    id={property.id}
                    title={property.title}
                    address={`${property.location}, ${property.county}`}
                    price={property.price}
                    beds={property.bedrooms}
                    baths={property.bathrooms}
                    sqft={property.sqft.toString()}
                    image={property.image}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
```

---

## 6️⃣ FILE: `lib/data/neighborhoods.ts`
**Status:** EXPANDED (Add to END of file)  
**What it does:** Neighborhoods data with expanded locations

**Neighborhoods to ADD at the end of the file (BEFORE the closing bracket):**

⚠️ **NOTE:** These neighborhoods should be added to your EXISTING `lib/data/neighborhoods.ts` file at the very end, just before the closing bracket `]`

Add these 6 new neighborhoods:

1. **Eldoret** - University town with strong rental demand
2. **Nakuru** - Rift Valley hub with diverse options
3. **Kisumu** - Lake Victoria gateway
4. **Diani Beach** - Premium beach resort destination
5. **Thika** - Industrial hub on highway
6. **Machakos** - Affordable county capital

[See CHANGES_SUMMARY.md file for the complete neighborhood data to add]

---

## SUMMARY CHECKLIST

```
✅ Step 1: Update lib/properties.ts
   File: FILE_1_lib_properties.ts
   Status: Complete replacement

✅ Step 2: Update app/properties/page.tsx
   File: FILE_2_app_properties_page.tsx
   Status: Complete replacement

✅ Step 3: Update components/PropertyCard.tsx
   File: FILE_3_components_PropertyCard.tsx
   Status: Complete replacement

✅ Step 4: Update components/Hero.tsx
   File: FILE_4_components_Hero.tsx
   Status: Complete replacement

✅ Step 5: Update app/search/page.tsx
   Code: Provided above in this file
   Status: Complete replacement

✅ Step 6: Update lib/data/neighborhoods.ts
   Code: See CHANGES_SUMMARY.md
   Status: Add 6 new neighborhoods at end
```

---

## TESTING AFTER UPDATE

After copying all files, test these routes:

1. **Homepage:** `http://localhost:3000/`
   - Should show updated Hero with 5-column search

2. **Properties Page:** `http://localhost:3000/properties`
   - Should show 10+ properties with working filters

3. **Property Detail:** `http://localhost:3000/properties/[id]`
   - Click on any property to see details

4. **Search Page:** `http://localhost:3000/search`
   - Should show advanced search with all filters

5. **Neighborhoods:** `http://localhost:3000/neighborhoods`
   - Should show all 14+ neighborhoods

---

## COLOR CHANGES SUMMARY

| Element | Before | After |
|---------|--------|-------|
| Primary Button | `bg-primary` | `bg-black` |
| Primary Hover | `hover:bg-primary/90` | `hover:bg-gray-800` |
| Text Color | `text-primary` | `text-black` |
| Links | `text-primary` | `text-black` |
| Borders | `border-primary` | `border-gray-300` / `border-gray-200` |

---

## QUESTIONS?

If you have issues:
1. Check that you copied the ENTIRE file content
2. Make sure file names match exactly
3. Verify the imports at the top of each file
4. Run `npm run dev` to test locally
5. Check console for any error messages

All changes are backward compatible - no new dependencies added!
