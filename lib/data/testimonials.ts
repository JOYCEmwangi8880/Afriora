export const testimonials = [
  {
    id: 1,
    name: 'James Kamau',
    role: 'Home Buyer',
    content: 'Africora made my home buying experience seamless and stress-free. The team was knowledgeable, responsive, and helped me find the perfect property within my budget.',
    image: '/testimonial-1.jpg',
    rating: 5,
    transactionType: 'Purchase'
  },
  {
    id: 2,
    name: 'Grace Mwangi',
    role: 'Property Seller',
    content: 'I sold my property in just 3 weeks with Africora\'s excellent marketing and negotiation skills. They handled everything professionally from start to finish.',
    image: '/testimonial-2.jpg',
    rating: 5,
    transactionType: 'Sale'
  },
  {
    id: 3,
    name: 'Peter Kipchoge',
    role: 'Real Estate Investor',
    content: 'The market insights and property recommendations from Africora have been invaluable for my investment portfolio. Great team with deep market knowledge.',
    image: '/testimonial-3.jpg',
    rating: 5,
    transactionType: 'Investment'
  },
  {
    id: 4,
    name: 'Diana Okonkwo',
    role: 'First-Time Buyer',
    content: 'As a first-time buyer, I was nervous, but Africora\'s team guided me through every step. They explained things clearly and I felt supported throughout the process.',
    image: '/testimonial-4.jpg',
    rating: 5,
    transactionType: 'Purchase'
  },
  {
    id: 5,
    name: 'Robert Nyambura',
    role: 'Property Developer',
    content: 'Working with Africora for property valuation and market analysis has been exceptional. Their reports are thorough and accurate.',
    image: '/testimonial-5.jpg',
    rating: 5,
    transactionType: 'Valuation'
  },
  {
    id: 6,
    name: 'Susan Kiplagat',
    role: 'Residential Buyer',
    content: 'Found my dream home through Africora. The personalized service and attention to detail made all the difference. Highly recommended!',
    image: '/testimonial-6.jpg',
    rating: 5,
    transactionType: 'Purchase'
  }
];

export const getTestimonials = () => {
  return testimonials;
};

export const getFeaturedTestimonials = (limit: number = 3) => {
  return testimonials.slice(0, limit);
};

export const getTestimonialsByType = (type: string) => {
  return testimonials.filter(t => t.transactionType === type);
};
