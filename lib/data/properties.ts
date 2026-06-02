export interface Property {
  id: string
  title: string
  slug: string
  location: string
  county: string
  price: number
  pricePerSqm: number
  bedrooms: number
  bathrooms: number
  squareFeet: number
  propertyType: 'Apartment' | 'Townhouse' | 'Standalone' | 'Commercial' | 'Land'
  status: 'For Sale' | 'For Rent'
  image: string
  images: string[]
  amenities: string[]
  description: string
  features: {
    parking: boolean
    garden: boolean
    pool: boolean
    gym: boolean
    securityGate: boolean
    waterTank: boolean
    solar: boolean
    airConditioning: boolean
  }
  agent: {
    name: string
    phone: string
    email: string
  }
  location_details: {
    latitude: number
    longitude: number
    nearbyAmenities: string[]
    distanceToNairobi: string
  }
  marketInsights: {
    appreciationRate: number
    averageRentalYield: number
    daysOnMarket: number
  }
  similarProperties: string[]
}

export interface SearchFilters {
  location: string
  priceMin: number
  priceMax: number
  bedrooms: number
  bathrooms: number
  propertyType: string
}

// Kenya Properties Data
export const properties: Property[] = [
  {
    id: 'prop-001',
    title: 'Luxury Villa with Tennis Court',
    slug: 'luxury-villa-karen',
    location: 'Karen',
    county: 'Nairobi',
    price: 85000000,
    pricePerSqm: 850000,
    bedrooms: 5,
    bathrooms: 4,
    squareFeet: 100000,
    propertyType: 'Standalone',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154341-be6161a56a0c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154342-be6161a56a0c?w=800&h=600&fit=crop',
    ],
    amenities: [
      'Tennis Court',
      'Swimming Pool',
      'Home Theater',
      'Sauna',
      'Gym',
      'Wine Cellar',
      'Guest House',
      'Landscaped Garden',
    ],
    description:
      'Stunning luxury villa in the prestigious Karen area. This exceptional property features a 5-bedroom main house with a guest wing, Olympic-sized swimming pool, professional tennis court, and immaculately landscaped gardens. Perfect for discerning buyers seeking the ultimate in luxury living in Nairobi.',
    features: {
      parking: true,
      garden: true,
      pool: true,
      gym: true,
      securityGate: true,
      waterTank: true,
      solar: true,
      airConditioning: true,
    },
    agent: {
      name: 'Joyce Mwangi',
      phone: '+254 701 234 567',
      email: 'joyce@afriora.com',
    },
    location_details: {
      latitude: -1.3083,
      longitude: 36.6614,
      nearbyAmenities: [
        'Nairobi Hospital - 2km',
        'Safari Park Hotel - 3km',
        'Karen Blixen Museum - 1.5km',
        'Dagoretti Forest - 2km',
      ],
      distanceToNairobi: '20km from Nairobi CBD',
    },
    marketInsights: {
      appreciationRate: 8.5,
      averageRentalYield: 4.2,
      daysOnMarket: 45,
    },
    similarProperties: ['prop-003', 'prop-010'],
  },
  {
    id: 'prop-002',
    title: 'Modern Apartment with City Views',
    slug: 'modern-apartment-westlands',
    location: 'Westlands',
    county: 'Nairobi',
    price: 28500000,
    pricePerSqm: 475000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 60000,
    propertyType: 'Apartment',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1512917774080-9b116b3b3440?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9b116b3b3440?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1512917774081-9b116b3b3440?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1512917774082-9b116b3b3440?w=800&h=600&fit=crop',
    ],
    amenities: [
      'City Views',
      'Balcony',
      'Gym',
      'Swimming Pool',
      'Security 24/7',
      'Parking Space',
      'Generator Backup',
      'Water Tank',
    ],
    description:
      'Contemporary 3-bedroom apartment in the heart of Westlands with stunning views of the Nairobi skyline. Located in a secure, modern building with premium facilities and excellent access to shopping, dining, and business centers.',
    features: {
      parking: true,
      garden: false,
      pool: true,
      gym: true,
      securityGate: true,
      waterTank: true,
      solar: false,
      airConditioning: true,
    },
    agent: {
      name: 'Joyce Mwangi',
      phone: '+254 701 234 567',
      email: 'joyce@afriora.com',
    },
    location_details: {
      latitude: -1.2758,
      longitude: 36.8025,
      nearbyAmenities: [
        'Westlands Shopping Centre - 0.5km',
        'Two Rivers Mall - 2km',
        'Villa Rosa Kempinski - 1km',
        'Westlands Business District - Walking distance',
      ],
      distanceToNairobi: '5km from CBD',
    },
    marketInsights: {
      appreciationRate: 6.8,
      averageRentalYield: 5.5,
      daysOnMarket: 20,
    },
    similarProperties: ['prop-003', 'prop-010'],
  },
  {
    id: 'prop-003',
    title: 'Contemporary Townhouse Complex',
    slug: 'townhouse-kilimani',
    location: 'Kilimani',
    county: 'Nairobi',
    price: 35000000,
    pricePerSqm: 583333,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 60000,
    propertyType: 'Townhouse',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600573472551-8090b5e0745e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600573472552-8090b5e0745e?w=800&h=600&fit=crop',
    ],
    amenities: [
      'Modern Kitchen',
      'Garden',
      'Parking',
      'Security System',
      'Natural Light',
      'Air Conditioning',
      'Communal Pool',
      'Gym Facility',
    ],
    description:
      'Spacious 4-bedroom townhouse in a secure, contemporary complex in Kilimani. Features modern finishes, ample natural light, and access to communal amenities including a swimming pool and fitness center. Ideal for families seeking a balance of privacy and community living.',
    features: {
      parking: true,
      garden: true,
      pool: false,
      gym: false,
      securityGate: true,
      waterTank: true,
      solar: false,
      airConditioning: true,
    },
    agent: {
      name: 'Joyce Mwangi',
      phone: '+254 701 234 567',
      email: 'joyce@afriora.com',
    },
    location_details: {
      latitude: -1.2871,
      longitude: 36.8128,
      nearbyAmenities: [
        'Prestige Plaza - 1.5km',
        'Kilimani Primary School - 0.8km',
        'Nairobi School - 1km',
        'Kilimani Park - 0.5km',
      ],
      distanceToNairobi: '8km from CBD',
    },
    marketInsights: {
      appreciationRate: 7.2,
      averageRentalYield: 4.8,
      daysOnMarket: 30,
    },
    similarProperties: ['prop-002', 'prop-010'],
  },
  {
    id: 'prop-004',
    title: 'Agricultural Land with Development Potential',
    slug: 'land-naivasha',
    location: 'Naivasha',
    county: 'Naivasha',
    price: 2500000,
    pricePerSqm: 50000,
    bedrooms: 0,
    bathrooms: 0,
    squareFeet: 500000,
    propertyType: 'Land',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1500595046891-9a86dc8e8b3d?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1500595046891-9a86dc8e8b3d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1500595046892-9a86dc8e8b3d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1500595046893-9a86dc8e8b3d?w=800&h=600&fit=crop',
    ],
    amenities: [
      'Level Terrain',
      'Good Access Road',
      'Near Naivasha Town',
      'Farming Infrastructure',
      'Water Source',
      'Fencing',
      'Utilities Available',
    ],
    description:
      '12-acre agricultural land in Naivasha with excellent development potential. The property features level terrain, good road access, and proximity to Lake Naivasha. Suitable for farming, agribusiness, or residential development. An excellent investment opportunity in Kenya\'s thriving agricultural region.',
    features: {
      parking: false,
      garden: false,
      pool: false,
      gym: false,
      securityGate: false,
      waterTank: false,
      solar: false,
      airConditioning: false,
    },
    agent: {
      name: 'Joyce Mwangi',
      phone: '+254 701 234 567',
      email: 'joyce@afriora.com',
    },
    location_details: {
      latitude: -0.7669,
      longitude: 36.4321,
      nearbyAmenities: [
        'Naivasha Town Centre - 5km',
        'Lake Naivasha - 8km',
        'Great Rift Valley - Nearby',
        'Agricultural Market - 3km',
      ],
      distanceToNairobi: '90km from Nairobi CBD',
    },
    marketInsights: {
      appreciationRate: 9.2,
      averageRentalYield: 3.5,
      daysOnMarket: 60,
    },
    similarProperties: ['prop-005', 'prop-009'],
  },
  {
    id: 'prop-005',
    title: 'Prime Commercial Building',
    slug: 'commercial-nakuru',
    location: 'Nakuru Town',
    county: 'Nakuru',
    price: 8500000,
    pricePerSqm: 425000,
    bedrooms: 0,
    bathrooms: 2,
    squareFeet: 20000,
    propertyType: 'Commercial',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1486406146927-c627a92ad1ab?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1486406146928-c627a92ad1ab?w=800&h=600&fit=crop',
    ],
    amenities: [
      'Ground Floor Retail',
      'Office Space Upstairs',
      'Parking Area',
      'High Foot Traffic',
      'Conference Rooms',
      'Generator Backup',
      'Security Features',
      'Prime Location',
    ],
    description:
      'Strategic commercial property in the heart of Nakuru town center. Ground floor retail space with high foot traffic and secure parking. Upper floors feature office space suitable for corporate or professional use. Excellent ROI potential with strong tenant demand in this thriving commercial hub.',
    features: {
      parking: true,
      garden: false,
      pool: false,
      gym: false,
      securityGate: true,
      waterTank: true,
      solar: false,
      airConditioning: true,
    },
    agent: {
      name: 'Joyce Mwangi',
      phone: '+254 701 234 567',
      email: 'joyce@afriora.com',
    },
    location_details: {
      latitude: -0.3031,
      longitude: 35.8996,
      nearbyAmenities: [
        'Nakuru CBD - Central',
        'Nakuru Hospital - 1km',
        'Nakuru Market - Walking distance',
        'Banks & ATMs - Adjacent',
      ],
      distanceToNairobi: '160km from Nairobi CBD',
    },
    marketInsights: {
      appreciationRate: 7.5,
      averageRentalYield: 7.8,
      daysOnMarket: 25,
    },
    similarProperties: ['prop-004', 'prop-009'],
  },
  {
    id: 'prop-006',
    title: 'Beachfront Property in Mombasa',
    slug: 'beachfront-mombasa-nyali',
    location: 'Nyali, Mombasa',
    county: 'Mombasa',
    price: 18000000,
    pricePerSqm: 300000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 60000,
    propertyType: 'Standalone',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1507003211170-0a1dd7228f2d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1507003211171-0a1dd7228f2d?w=800&h=600&fit=crop',
    ],
    amenities: [
      'Beach Access',
      'Sea Views',
      'Swimming Pool',
      'Deck & Terrace',
      'Boat Dock',
      'Coconut Grove',
      'Outdoor Kitchen',
      'Beach Bar Area',
    ],
    description:
      'Exclusive beachfront villa in prestigious Nyali, Mombasa. Direct beach access with stunning ocean views and a private jetty. Features a modern design with seamless indoor-outdoor living, swimming pool, and tropical landscaping. An ideal investment for luxury beach living in one of Kenya\'s premier coastal destinations.',
    features: {
      parking: true,
      garden: true,
      pool: true,
      gym: false,
      securityGate: true,
      waterTank: true,
      solar: true,
      airConditioning: true,
    },
    agent: {
      name: 'Joyce Mwangi',
      phone: '+254 701 234 567',
      email: 'joyce@afriora.com',
    },
    location_details: {
      latitude: -4.0521,
      longitude: 39.2658,
      nearbyAmenities: [
        'Nyali Beach - Direct Access',
        'Nyali Golf Club - 2km',
        'Mombasa International Airport - 15km',
        'Fort Jesus - 8km',
      ],
      distanceToNairobi: '500km from Nairobi CBD',
    },
    marketInsights: {
      appreciationRate: 5.8,
      averageRentalYield: 6.5,
      daysOnMarket: 50,
    },
    similarProperties: ['prop-007', 'prop-008'],
  },
  {
    id: 'prop-007',
    title: 'Modern Family Home in Eldoret',
    slug: 'family-home-eldoret',
    location: 'Eldoret',
    county: 'Uasin Gishu',
    price: 12000000,
    pricePerSqm: 200000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 60000,
    propertyType: 'Standalone',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1564013799920-ab600027ffc6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1564013799921-ab600027ffc6?w=800&h=600&fit=crop',
    ],
    amenities: [
      'Open Plan Living',
      'Modern Kitchen',
      'Garden & Landscaping',
      'Parking Space',
      'Security Fence',
      'Water Tank',
      'Solar System',
      'Study Room',
    ],
    description:
      'Contemporary 4-bedroom family home in Eldoret with modern amenities and excellent value. Features open-plan living areas, a well-equipped kitchen, and a spacious garden. Located in a peaceful residential area with good access to schools, shopping, and business centers.',
    features: {
      parking: true,
      garden: true,
      pool: false,
      gym: false,
      securityGate: true,
      waterTank: true,
      solar: true,
      airConditioning: false,
    },
    agent: {
      name: 'Joyce Mwangi',
      phone: '+254 701 234 567',
      email: 'joyce@afriora.com',
    },
    location_details: {
      latitude: 0.5143,
      longitude: 35.2695,
      nearbyAmenities: [
        'Eldoret Town Centre - 3km',
        'Moi University - 5km',
        'Eldoret International Airport - 8km',
        'Schools & Shopping - Nearby',
      ],
      distanceToNairobi: '320km from Nairobi CBD',
    },
    marketInsights: {
      appreciationRate: 6.5,
      averageRentalYield: 4.2,
      daysOnMarket: 35,
    },
    similarProperties: ['prop-008', 'prop-010'],
  },
  {
    id: 'prop-008',
    title: 'Lakefront Villa in Kisumu',
    slug: 'lakefront-villa-kisumu',
    location: 'Kisumu',
    county: 'Kisumu',
    price: 16500000,
    pricePerSqm: 275000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 60000,
    propertyType: 'Standalone',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600011689520-08be6efcc927?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600011689520-08be6efcc927?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600011689521-08be6efcc927?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600011689522-08be6efcc927?w=800&h=600&fit=crop',
    ],
    amenities: [
      'Lake Views',
      'Fishing Dock',
      'Lakefront Access',
      'Garden',
      'Patio Area',
      'Private Jetty',
      'Outdoor Furniture',
      'Water Features',
    ],
    description:
      'Beautiful lakefront villa on the shores of Lake Victoria in Kisumu. Spectacular views and direct lake access make this an exceptional property. Perfect for those seeking a tranquil waterfront lifestyle combined with urban conveniences. A rare investment opportunity in Kenya\'s lake region.',
    features: {
      parking: true,
      garden: true,
      pool: false,
      gym: false,
      securityGate: true,
      waterTank: true,
      solar: true,
      airConditioning: false,
    },
    agent: {
      name: 'Joyce Mwangi',
      phone: '+254 701 234 567',
      email: 'joyce@afriora.com',
    },
    location_details: {
      latitude: -0.1022,
      longitude: 34.7617,
      nearbyAmenities: [
        'Lake Victoria - Direct Access',
        'Kisumu City Centre - 5km',
        'Kisumu Impala Sanctuary - 8km',
        'Kisii Golf Club - 30km',
      ],
      distanceToNairobi: '380km from Nairobi CBD',
    },
    marketInsights: {
      appreciationRate: 7.1,
      averageRentalYield: 4.8,
      daysOnMarket: 40,
    },
    similarProperties: ['prop-006', 'prop-007'],
  },
  {
    id: 'prop-009',
    title: 'Strategic Plot in Syokimau',
    slug: 'plot-syokimau',
    location: 'Syokimau',
    county: 'Machakos',
    price: 3200000,
    pricePerSqm: 64000,
    bedrooms: 0,
    bathrooms: 0,
    squareFeet: 50000,
    propertyType: 'Land',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1500382017468-7049e00d5e96?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1500382017468-7049e00d5e96?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1500382017469-7049e00d5e96?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1500382017470-7049e00d5e96?w=800&h=600&fit=crop',
    ],
    amenities: [
      'Level Terrain',
      'Strategic Location',
      'Good Access Road',
      'Electricity Nearby',
      'Water Pipeline',
      'Building Approved',
      'Near SGR Station',
      'Commercial Potential',
    ],
    description:
      'Premium plot in Syokimau strategically positioned near the new Standard Gauge Railway station. Excellent for residential or commercial development. The plot is level, well-serviced with utilities, and has strong growth potential due to the proximity to Jomo Kenyatta International Airport and ICDC Industrial Park.',
    features: {
      parking: false,
      garden: false,
      pool: false,
      gym: false,
      securityGate: false,
      waterTank: false,
      solar: false,
      airConditioning: false,
    },
    agent: {
      name: 'Joyce Mwangi',
      phone: '+254 701 234 567',
      email: 'joyce@afriora.com',
    },
    location_details: {
      latitude: -1.4189,
      longitude: 36.7846,
      nearbyAmenities: [
        'SGR Station Syokimau - 2km',
        'ICDC Industrial Park - 5km',
        'JKIA - 15km',
        'Machakos Town - 25km',
      ],
      distanceToNairobi: '30km from Nairobi CBD',
    },
    marketInsights: {
      appreciationRate: 10.5,
      averageRentalYield: 0,
      daysOnMarket: 55,
    },
    similarProperties: ['prop-004', 'prop-005'],
  },
  {
    id: 'prop-010',
    title: 'Contemporary Home in Ngong Hills',
    slug: 'contemporary-home-ngong',
    location: 'Ngong Hills',
    county: 'Kajiado',
    price: 32000000,
    pricePerSqm: 533333,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 60000,
    propertyType: 'Standalone',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154341-be6161a56a0c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154342-be6161a56a0c?w=800&h=600&fit=crop',
    ],
    amenities: [
      'Mountain Views',
      'Panoramic Vistas',
      'Garden with Trees',
      'Guest Wing',
      'Modern Architecture',
      'Large Living Areas',
      'Security System',
      'Water Features',
    ],
    description:
      'Striking contemporary home perched on Ngong Hills with breathtaking panoramic views of Nairobi and the surrounding landscapes. Features modern architecture, spacious living areas, and a dedicated guest wing. The mature landscaped gardens offer privacy and serenity while maintaining proximity to the city.',
    features: {
      parking: true,
      garden: true,
      pool: false,
      gym: false,
      securityGate: true,
      waterTank: true,
      solar: true,
      airConditioning: true,
    },
    agent: {
      name: 'Joyce Mwangi',
      phone: '+254 701 234 567',
      email: 'joyce@afriora.com',
    },
    location_details: {
      latitude: -1.3584,
      longitude: 36.6719,
      nearbyAmenities: [
        'Ngong Hills National Park - 1km',
        'Nairobi National Park - 5km',
        'Karen Blixen Museum - 4km',
        'Giraffe Centre - 6km',
      ],
      distanceToNairobi: '25km from Nairobi CBD',
    },
    marketInsights: {
      appreciationRate: 8.8,
      averageRentalYield: 4.5,
      daysOnMarket: 35,
    },
    similarProperties: ['prop-001', 'prop-003'],
  },
]

// Helper functions
export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id)
}

export function getPropertiesByLocation(location: string): Property[] {
  return properties.filter((p) => p.location.toLowerCase().includes(location.toLowerCase()))
}

export function getPropertiesByCounty(county: string): Property[] {
  return properties.filter((p) => p.county === county)
}

export function getPropertiesByBedrooms(bedrooms: number): Property[] {
  return properties.filter((p) => p.bedrooms >= bedrooms)
}

export function getPropertiesByPriceRange(min: number, max: number): Property[] {
  return properties.filter((p) => p.price >= min && p.price <= max)
}

// Constants
export const KENYAN_COUNTIES = [
  'Nairobi',
  'Nakuru',
  'Mombasa',
  'Uasin Gishu',
  'Kisumu',
  'Machakos',
  'Kajiado',
]

export const PRICE_RANGES = [
  { label: 'KES 0 - 5M', min: 0, max: 5000000 },
  { label: 'KES 5M - 15M', min: 5000000, max: 15000000 },
  { label: 'KES 15M - 30M', min: 15000000, max: 30000000 },
  { label: 'KES 30M - 50M', min: 30000000, max: 50000000 },
  { label: 'KES 50M+', min: 50000000, max: 100000000 },
]

export const BEDROOM_OPTIONS = [0, 1, 2, 3, 4, 5]

export const PROPERTY_TYPES = ['Apartment', 'Townhouse', 'Standalone', 'Commercial', 'Land']
