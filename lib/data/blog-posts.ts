export const blogPosts = [
  {
    id: 'kenyan-property-investment-guide',
    slug: 'kenyan-property-investment-guide',
    title: 'The Complete Guide to Real Estate Investment in Kenya',
    excerpt: 'Learn key strategies for building wealth through property investment in Kenya\'s growing real estate market.',
    content: 'Real estate investment in Kenya has become increasingly attractive for both local and international investors. Kenya\'s real estate market is characterized by strong fundamentals, including steady urbanization, growing middle class, and favorable demographics.\n\n## Key Investment Strategies\n\n1. **Residential Properties**: Long-term appreciation and rental income potential\n2. **Commercial Properties**: Higher yields in prime business districts\n3. **Land Banking**: Acquiring undeveloped land in growth corridors\n\n## Top Investment Locations\n\n- **Nairobi**: Westlands, Karen, and Kilimani offer premium properties\n- **Mombasa**: Coastal properties with tourism potential\n- **Nakuru**: Emerging commercial hub with growth potential\n\n## Risk Management\n\nAlways conduct proper due diligence, verify land titles, and engage professional valuers. Understanding market cycles and location fundamentals is crucial for success.',
    author: 'Joyce Mwangi',
    date: '2024-05-15',
    category: 'Investment',
    image: '/blog-investment.jpg',
    readTime: 8
  },
  {
    id: 'first-time-buyer-tips',
    slug: 'first-time-buyer-tips',
    title: '5 Essential Tips for First-Time Home Buyers',
    excerpt: 'Navigate the home buying process with confidence using these proven strategies for first-time buyers.',
    content: 'Buying your first home is an exciting milestone. Here are essential tips to help you make the right decision:\n\n## 1. Get Pre-Approved for a Mortgage\n\nUnderstand your budget before you start searching for properties.\n\n## 2. Save for a Down Payment\n\nAim for at least 10-20% of the property price as a down payment.\n\n## 3. Get a Professional Home Inspection\n\nAlways hire an independent inspector to identify potential issues.\n\n## 4. Understand the Location\n\nInvest time researching neighborhoods, schools, and amenities.\n\n## 5. Don\'t Rush the Process\n\nTake your time to find the right property that meets your needs and budget.',
    author: 'Sarah Mwangi',
    date: '2024-05-10',
    category: 'Buying',
    image: '/blog-buyer.jpg',
    readTime: 6
  },
  {
    id: 'home-valuation-factors',
    slug: 'home-valuation-factors',
    title: 'What Factors Affect Your Home\'s Valuation?',
    excerpt: 'Understand the key factors that determine your property\'s market value and appraisal.',
    content: 'Home valuation is a critical aspect of real estate transactions. Multiple factors influence how appraisers determine property value:\n\n## Property-Specific Factors\n\n- **Location**: Neighborhood quality and proximity to amenities\n- **Condition**: Age, maintenance, and structural integrity\n- **Size**: Square footage and number of rooms\n- **Features**: Special amenities, renovations, and upgrades\n\n## Market Factors\n\n- **Market Trends**: Supply and demand dynamics\n- **Interest Rates**: Affect buyer purchasing power\n- **Economic Conditions**: Overall market health\n- **Comparable Sales**: Recent sales of similar properties\n\n## Improvements and Maintenance\n\nRegular maintenance and strategic upgrades can significantly enhance property value. Focus on kitchen, bathroom, and curb appeal improvements.',
    author: 'Michael Kipchoge',
    date: '2024-05-05',
    category: 'Valuation',
    image: '/blog-valuation.jpg',
    readTime: 7
  },
  {
    id: 'nairobi-real-estate-trends',
    slug: 'nairobi-real-estate-trends',
    title: 'Nairobi Real Estate Trends: What\'s Happening in 2024?',
    excerpt: 'Discover the latest trends shaping Nairobi\'s vibrant real estate market in 2024.',
    content: 'Nairobi\'s real estate market continues to evolve with several emerging trends:\n\n## Rising Demand for Satellite Towns\n\nProperties in Kiambu, Thika, and Naivasha are seeing increased demand as people seek affordable alternatives to central Nairobi.\n\n## Green Buildings\n\nEco-friendly properties with solar power, rainwater harvesting, and green spaces are becoming increasingly popular.\n\n## Smart Homes\n\nTechnology integration in residential properties is becoming a key selling point.\n\n## Mixed-Use Developments\n\nDevelopers are focusing on mixed-use projects combining residential, commercial, and retail spaces.\n\n## Affordable Housing\n\nGrowth in middle-income housing segments to cater to Kenya\'s expanding middle class.',
    author: 'Anna Makena',
    date: '2024-04-28',
    category: 'Market Trends',
    image: '/blog-trends.jpg',
    readTime: 5
  },
  {
    id: 'selling-property-quickly',
    slug: 'selling-property-quickly',
    title: 'How to Sell Your Property Faster and Get Better Offers',
    excerpt: 'Proven strategies to accelerate your property sale and maximize your returns.',
    content: 'Selling a property can take time, but with the right strategies, you can expedite the process:\n\n## Competitive Pricing\n\nPrice your property competitively based on market analysis and comparable properties.\n\n## Professional Photography\n\nHigh-quality photos and virtual tours are essential in today\'s market.\n\n## Strategic Marketing\n\n- List on multiple platforms\n- Use social media effectively\n- Host open houses\n- Engage professional agents\n\n## Property Staging\n\nMake your home appealing by:\n- Decluttering\n- Fresh paint\n- Minor repairs\n- Landscaping improvements\n\n## Flexible Terms\n\nConsider flexible payment terms or rent-to-own options to attract more buyers.',
    author: 'David Ochieng',
    date: '2024-04-20',
    category: 'Selling',
    image: '/blog-selling.jpg',
    readTime: 6
  }
];

export const getBlogPostBySlug = (slug: string) => {
  return blogPosts.find(post => post.slug === slug);
};

export const getBlogByCategory = (category: string) => {
  return blogPosts.filter(post => post.category === category);
};

export const getAllBlogPosts = () => {
  return blogPosts;
};

export const getRecentBlogPosts = (limit: number = 3) => {
  return blogPosts.slice(0, limit);
};
