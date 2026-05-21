export const marketData = [
  {
    id: 'nairobi',
    name: 'Nairobi County',
    region: 'Central Kenya',
    averagePrice: 'KES 8,500,000',
    pricePerSqm: 'KES 45,000',
    totalProperties: 1250,
    activeListings: 342,
    medianDaysOnMarket: 28,
    priceChange: '+4.2%',
    marketTrend: 'up',
    topAreas: ['Karen', 'Westlands', 'Kilimani', 'Kileleshwa', 'Runda'],
    demographics: {
      avgAge: '35',
      familiesPercent: '68%',
      investorsPercent: '32%',
    },
    marketInsights: 'Strong demand for residential properties in upmarket suburbs. Property values continue to appreciate steadily.',
    description: 'Nairobi remains Kenya\'s most vibrant real estate market with diverse options ranging from affordable apartments to luxury estates.'
  },
  {
    id: 'mombasa',
    name: 'Mombasa County',
    region: 'Coastal',
    averagePrice: 'KES 4,200,000',
    pricePerSqm: 'KES 18,500',
    totalProperties: 580,
    activeListings: 145,
    medianDaysOnMarket: 35,
    priceChange: '+2.8%',
    marketTrend: 'up',
    topAreas: ['Nyali', 'Kilifi', 'Diani', 'Old Town', 'Bamburi'],
    demographics: {
      avgAge: '32',
      familiesPercent: '55%',
      investorsPercent: '45%',
    },
    marketInsights: 'Coastal properties attracting both local and international investors. Tourism-linked developments showing strong growth.',
    description: 'Mombasa offers coastal living with a mix of residential, commercial, and tourist-oriented properties.'
  },
  {
    id: 'nakuru',
    name: 'Nakuru County',
    region: 'Rift Valley',
    averagePrice: 'KES 2,800,000',
    pricePerSqm: 'KES 12,000',
    totalProperties: 420,
    activeListings: 98,
    medianDaysOnMarket: 42,
    priceChange: '+5.1%',
    marketTrend: 'up',
    topAreas: ['Nakuru Town', 'Naivasha', 'Gilgil', 'Njoro', 'Subukia'],
    demographics: {
      avgAge: '36',
      familiesPercent: '72%',
      investorsPercent: '28%',
    },
    marketInsights: 'Emerging commercial hub with rapid urbanization. Excellent investment potential for long-term growth.',
    description: 'Nakuru is experiencing significant growth as a commercial and residential hub with affordable property options.'
  },
  {
    id: 'kisumu',
    name: 'Kisumu County',
    region: 'Western Kenya',
    averagePrice: 'KES 1,900,000',
    pricePerSqm: 'KES 8,500',
    totalProperties: 320,
    activeListings: 76,
    medianDaysOnMarket: 48,
    priceChange: '+3.3%',
    marketTrend: 'up',
    topAreas: ['Kisumu City', 'Kericho', 'Katapiri', 'Maseno', 'Muhoroni'],
    demographics: {
      avgAge: '34',
      familiesPercent: '70%',
      investorsPercent: '30%',
    },
    marketInsights: 'Strategic location along Lake Victoria. Growing commercial and industrial development attracting investment.',
    description: 'Kisumu offers opportunities in both residential and commercial real estate with competitive pricing.'
  },
  {
    id: 'kiambu',
    name: 'Kiambu County',
    region: 'Central Kenya',
    averagePrice: 'KES 5,200,000',
    pricePerSqm: 'KES 28,000',
    totalProperties: 680,
    activeListings: 167,
    medianDaysOnMarket: 25,
    priceChange: '+4.7%',
    marketTrend: 'up',
    topAreas: ['Thika', 'Kiambu Town', 'Ruiru', 'Limuru', 'Karuri'],
    demographics: {
      avgAge: '33',
      familiesPercent: '65%',
      investorsPercent: '35%',
    },
    marketInsights: 'Proximity to Nairobi making it an attractive option for satellite living. Infrastructure improvements driving growth.',
    description: 'Kiambu is a rapidly growing county with excellent connectivity to Nairobi and diverse property options.'
  },
];

export const getMarketDataById = (id: string) => {
  return marketData.find(m => m.id === id);
};

export const getAllMarkets = () => {
  return marketData;
};
