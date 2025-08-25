export interface Product {
  id: string;
  name: string;
  price: number; // Price in cents
  image: string;
  description: string;
  sizes: number[];
  category: string;
  stripe_price_id: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Air Max Classic',
    price: 12999,
    image: '/api/placeholder/400/400',
    description: 'Classic comfortable running shoes with air cushioning technology.',
    sizes: [7, 8, 9, 10, 11, 12],
    category: 'Running',
    stripe_price_id: 'price_1234567890'
  },
  {
    id: '2',
    name: 'Urban Walker',
    price: 8999,
    image: '/api/placeholder/400/400',
    description: 'Stylish casual shoes perfect for everyday wear in the city.',
    sizes: [6, 7, 8, 9, 10, 11],
    category: 'Casual',
    stripe_price_id: 'price_1234567891'
  },
  {
    id: '3',
    name: 'Sport Pro',
    price: 15999,
    image: '/api/placeholder/400/400',
    description: 'Professional athletic shoes designed for peak performance.',
    sizes: [7, 8, 9, 10, 11, 12, 13],
    category: 'Athletic',
    stripe_price_id: 'price_1234567892'
  },
  // Add more products as needed...
];
