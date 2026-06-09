# Neighborhood 404 Error - Troubleshooting Guide

## Problem: /neighborhoods/karen returning 404

If you've copied the code but still getting 404 errors, follow this checklist:

---

## Step 1: Verify File Structure

Make sure your local project has this exact structure:

```
your-project/
├── app/
│   └── neighborhoods/
│       ├── page.tsx          (lists all neighborhoods)
│       └── [slug]/
│           └── page.tsx      (individual neighborhood detail)
├── lib/
│   └── data/
│       └── neighborhoods.ts  (neighborhood data)
└── components/
    ├── NeighborhoodCard.tsx
    ├── FeaturedCounties.tsx
    └── FeaturedProperties.tsx
```

---

## Step 2: Check File Contents

### Required: `/app/neighborhoods/page.tsx`

Should display list of all neighborhoods with cards. This file should already exist in your project.

### Required: `/app/neighborhoods/[slug]/page.tsx`

This is the CRITICAL file. It must have:

1. **Line 1-10:** All imports (Navigation, Footer, neighborhoods data, Button, Card, Badge, Image, Link, lucide icons, notFound)
2. **Line 12:** `export const dynamic = 'force-dynamic'` ← MUST HAVE
3. **Line 14-17:** `generateStaticParams` function
4. **Line 20-28:** `generateMetadata` async function with `params: Promise<{ slug: string }>`
5. **Line 31-41:** `default async function NeighborhoodDetailPage` with async params handling
6. **Line 36:** `const { slug } = await params` ← MUST HAVE (await is critical)
7. **Rest:** JSX markup for the detail page

### Required: `/lib/data/neighborhoods.ts`

Should contain array of neighborhoods with these fields for each:
- `id`: string
- `slug`: string (lowercase, matches URL)
- `name`: string
- `county`: string
- All other fields (description, image, amenities, schools, etc.)

Example for Karen:
```typescript
{
  id: 'karen',
  slug: 'karen',
  name: 'Karen',
  county: 'Nairobi',
  // ... rest of data
}
```

---

## Step 3: Fix Common Issues

### Issue: Still getting 404 after copying

**Solution 1: Restart Dev Server**
```bash
# Kill the dev server
Ctrl+C

# Clear Next.js cache
rm -rf .next

# Restart
npm run dev
```

**Solution 2: Check Imports**

Make sure this line is at the TOP of `/app/neighborhoods/[slug]/page.tsx`:
```typescript
import { neighborhoods } from '@/lib/data/neighborhoods'
```

The path MUST be `@/lib/data/neighborhoods` NOT `@/lib/neighborhoods`

**Solution 3: Verify Neighborhood Slugs**

Check that the slug in the URL matches a slug in your data.

For example:
- URL: `http://localhost:3000/neighborhoods/karen`
- Data must have: `slug: 'karen'` (lowercase!)

**Solution 4: Check for typos in imports**

Make sure you have:
- ✅ `import { notFound } from 'next/navigation'`
- ✅ `export const dynamic = 'force-dynamic'`
- ✅ `const { slug } = await params` (with AWAIT)

---

## Step 4: Test Each Route

Open these in your browser:

1. http://localhost:3000/neighborhoods
   - Should show list of all neighborhoods with cards
   - Should NOT be 404

2. http://localhost:3000/neighborhoods/karen
   - Should show Karen detail page
   - If 404: Check slug in data (must be 'karen')

3. http://localhost:3000/neighborhoods/westlands
   - Should show Westlands detail page
   - If 404: Check slug in data (must be 'westlands')

4. http://localhost:3000/neighborhoods/mombasa
   - Should show Mombasa detail page
   - If 404: Check slug in data

---

## Step 5: Check Browser Console

Open DevTools (F12) → Console tab and look for errors like:

- `Module not found` → Check import paths
- `undefined is not an object` → Check data structure
- `neighborhood is undefined` → Slug doesn't match data

---

## Step 6: Verify with Console Logs

Add this to your `[slug]/page.tsx` file (line 36, after `const { slug } = await params`):

```typescript
console.log('[v0] Slug:', slug)
console.log('[v0] Neighborhoods:', neighborhoods.map(n => n.slug))
console.log('[v0] Found:', neighborhoods.find(n => n.slug === slug))
```

Then check browser console to see what's being logged. If "Found:" shows `undefined`, the slug doesn't match your data.

Remove this after debugging:
```typescript
// Remove the console.logs above
```

---

## Step 7: Full File Verification

Your `/app/neighborhoods/[slug]/page.tsx` should start with:

```typescript
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { neighborhoods } from '@/lib/data/neighborhoods'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin, Home, TrendingUp, GraduationCap, Car, DollarSign, Clock, Users, MapIcon } from 'lucide-react'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export const generateStaticParams = () => {
  return neighborhoods.map((neighborhood) => ({
    slug: neighborhood.slug,
  }))
}

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params
  const neighborhood = neighborhoods.find(n => n.slug === slug)
  if (!neighborhood) return {}

  return {
    title: `${neighborhood.name} - Real Estate Guide | Afriora`,
    description: `${neighborhood.description} Explore market data, amenities, schools, and investment opportunities in ${neighborhood.name}.`,
  }
}

export default async function NeighborhoodDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const neighborhood = neighborhoods.find(n => n.slug === slug)

  if (!neighborhood) {
    notFound()
  }

  // ... rest of component
}
```

---

## If Still Not Working

1. Make sure your app is on **Next.js 16** or higher
   - Check: `package.json` → `"next": "^16.0.0"`

2. Restart everything:
   ```bash
   npm run dev
   # Or
   npm i
   npm run dev
   ```

3. Try accessing: `http://localhost:3000/neighborhoods`
   - If this works, issue is with [slug] route
   - If this is 404, issue is with app structure

---

## Common Mistakes

❌ Using old syntax: `params: { slug: string }` 
✅ Use new syntax: `params: Promise<{ slug: string }>`

❌ Forgetting await: `const { slug } = params`
✅ Must await: `const { slug } = await params`

❌ Wrong import path: `@/lib/neighborhoods`
✅ Correct path: `@/lib/data/neighborhoods`

❌ Slug mismatch: URL `/karen` but data has `slug: 'Karen'` (uppercase)
✅ Must match exactly: Both lowercase `'karen'`

❌ Not restarting dev server after changes
✅ Always restart after file changes: `Ctrl+C` then `npm run dev`

---

## Success Indicators

When working correctly:
- ✅ No 404 error on /neighborhoods/karen
- ✅ Neighborhood name shows in page title (browser tab)
- ✅ All neighborhood details display
- ✅ Images load
- ✅ Buttons work
- ✅ No console errors

---

Follow these steps in order and your neighborhoods should work!
