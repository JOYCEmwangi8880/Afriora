# Homepage Layout & Structure

## Visual Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                       NAVIGATION BAR                             │
│  Logo: A Afriora    Home | Properties | Market | Blog | ...     │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│                    HERO SECTION (Full Screen)                    │
│                                                                   │
│              [Beautiful Background Image Overlay]                │
│                                                                   │
│           JOYCE MWANGI, REALTOR®                                 │
│                                                                   │
│              AFRIORA HOMES                                       │
│         YOUR HOME. MY COMMITMENT.                                │
│                                                                   │
│      ┌─────────────────────────────────────────────────┐         │
│      │                SEARCH BAR                       │         │
│      ├─────────────┬──────────────┬──────────────┬────┤         │
│      │ Location    │ Price Range  │ Beds & Baths │ 🔍 │         │
│      │ [Input]     │ [Dropdown]   │ [Dropdown]   │    │         │
│      └─────────────┴──────────────┴──────────────┴────┘         │
│      Additional Search Options →                                 │
│                                                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│               FEATURED PROPERTIES (3 columns)                    │
│                                                                   │
│     [Property 1]    [Property 2]    [Property 3]                │
│                                                                   │
├─────────────────────────────────────────────────────────────────┤
│                   FEATURED COUNTIES (3-4 cards)                  │
│                                                                   │
│     [Nairobi]    [Nakuru]    [Naivasha]    [Mombasa]            │
│                                                                   │
├─────────────────────────────────────────────────────────────────┤
│                   REAL ESTATE SERVICES (3 cards)                 │
│                                                                   │
│    [Sell Home]      [Buy Home]     [Valuation]                  │
│                                                                   │
├─────────────────────────────────────────────────────────────────┤
│                     WHY CHOOSE AFRIORA (4 boxes)                │
│                                                                   │
│  [Expert Knowledge] [Trusted Service] [Reports] [Technology]   │
│                                                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│                    CLIENT TESTIMONIALS (3 cards)                 │
│                                                                   │
│     ⭐ "Great Service"    ⭐ "Quick Sale"    ⭐ "Expert Help"    │
│                                                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│                         CALL TO ACTION                           │
│              Ready to Work with Us? Get Started Today            │
│                                                                   │
├─────────────────────────────────────────────────────────────────┤
│                         FOOTER                                   │
│    Copyright © 2026 Afriora | Contact | Social Media           │
└─────────────────────────────────────────────────────────────────┘
```

---

## Section Details

### 1. Navigation Bar
**Location**: Fixed at top
**Colors**: White background with dark text
**Elements**:
- Logo (A icon + Afriora text)
- Navigation links (removed Search)
- CTA button "Get in Touch"

### 2. Hero Section ⭐ NEW
**Height**: Full viewport (max 600px)
**Background**: Beautiful cityscape/property image
**Overlay**: Dark overlay (35% opacity)
**Content Alignment**: Center
**Text Color**: White with varying opacity

**Elements in Hero**:
- Agent Name: "JOYCE MWANGI, REALTOR®" (small, tracking-wide)
- Main Heading: "AFRIORA HOMES" (largest, bold)
- Tagline: "YOUR HOME. MY COMMITMENT." (medium, tracking-wide)
- Search Bar with 4 fields
- Link to advanced search

### 3. Featured Properties
**Layout**: 3-column grid (responsive)
**Cards**: Show property image, price, beds, baths, location
**Action**: Click to view details

### 4. Featured Counties
**Layout**: 4-column grid
**Cards**: County info, property count
**Action**: Links to county details

### 5. Real Estate Services
**Layout**: 3-column grid
**Cards**: Service title, description, CTA button
**Services**:
- Sell a Home
- Buy a Home
- Home Valuation

### 6. Why Choose Afriora
**Layout**: 4-column grid
**Icons**: Checkmark in colored circles
**Points**:
- Expert Knowledge
- Trusted Service
- Market Reports
- Modern Technology

### 7. Client Testimonials
**Layout**: 3-column grid
**Cards**: 5-star rating, quote, client name & role
**Background**: Light gray section
**Action**: None (display only)

### 8. Call to Action
**Background**: Primary color (brand color)
**Text**: White
**Layout**: Centered
**Button**: "Get Started Today"

### 9. Footer
**Background**: Dark
**Links**: Various navigation and social
**Contact**: Company info

---

## Key CSS Classes

```css
/* Hero Section */
.hero {
  height: 100vh; /* or max-h-[600px] */
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Search Bar */
.search-bar {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}

/* Responsive Breakpoints */
@media (max-width: 768px) {
  .search-bar {
    grid-template-columns: 1fr;
  }
  .hero h1 {
    font-size: 2.25rem; /* md:text-6xl to responsive */
  }
}
```

---

## Search Bar Details

### Field 1: Location
- Type: Text Input
- Placeholder: "Enter Cities or Areas"
- Width: 1/4
- Icon: Optional location pin

### Field 2: Price Range
- Type: Select Dropdown
- Options: Any Price, 10M+, 25M+, 50M+, 75M+
- Width: 1/4

### Field 3: Beds & Baths
- Type: Select Dropdown
- Options: Any, 1 Bed, 2 Beds, 3+ Beds
- Width: 1/4

### Field 4: Search Button
- Type: Button
- Icon: Search icon (🔍)
- Text: "Search"
- Color: Primary brand color
- Width: 1/4

### Field 5: Advanced Search Link
- Text: "ADDITIONAL SEARCH OPTIONS →"
- Size: Small text
- Color: Primary blue
- Position: Below search bar, centered

---

## Color Scheme

```
Primary Color:      #[Your Brand Color]  - Used for buttons, accents
Secondary/Accent:   #[Accent Color]      - Supporting highlights
White:              #FFFFFF              - Backgrounds, overlays
Gray:               #F3F4F6 - #6B7280    - Text, dividers, sections
Text:               #1F2937              - Main content
Success:            #10B981              - Positive actions
Warning:            #F59E0B              - Cautions
Error:              #EF4444              - Errors
```

---

## Typography

```
Hero Title (H1):
- Font: Bold
- Size: 3.5rem (md) / 4rem (lg) / 5rem (2xl)
- Spacing: Letter-spacing (tracking-tight)
- Color: White

Hero Subtitle:
- Font: Light
- Size: 1.125rem
- Spacing: Letter-spacing (tracking-widest)
- Color: White/90%

Section Titles (H2):
- Font: Bold
- Size: 2.25rem / 3rem
- Color: Foreground

Body Text:
- Font: Regular
- Size: 1rem
- Color: Foreground/70%
- Line-height: 1.5
```

---

## Responsive Design

### Desktop (1024px+)
- Search bar: 4 columns
- Grid layouts: 3-4 columns
- Full hero height
- Sidebar elements visible

### Tablet (768px - 1023px)
- Search bar: 2 columns
- Grid layouts: 2-3 columns
- Hero height: 80vh
- Touch-friendly buttons

### Mobile (< 768px)
- Search bar: 1 column (stacked)
- Grid layouts: 1 column
- Hero height: 70vh
- Larger touch targets
- Simplified navigation

---

## Accessibility Features

✅ Semantic HTML structure
✅ ARIA labels on form inputs
✅ Color contrast meets WCAG standards
✅ Keyboard navigable
✅ Mobile-friendly touch targets (44px min)
✅ Alt text on images
✅ Skip navigation link (if needed)

---

## Performance Optimizations

- Lazy loading for images
- Optimized image sizes
- CSS grid for layout efficiency
- Minimal JavaScript
- Hardware-accelerated animations

---

## Browser Support

✅ Chrome/Chromium (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
✅ Mobile browsers

---

**Design Status**: ✅ Complete and Implemented
**Ready for**: Testing and feedback
