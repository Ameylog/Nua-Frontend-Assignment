import type { ColorOption, Review } from '../types';

export const COLORS: ColorOption[] = [
  { name: 'Forest', hex: '#2d5a27' },
  { name: 'Stone',  hex: '#8c7b6b' },
  { name: 'Midnight', hex: '#1a1f2e' },
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

// stock: 0 = sold out, 1-2 = low stock, 3+ = available
export const VARIANT_STOCK: Record<string, number> = {
  'Forest-XS': 4, 'Forest-S': 0, 'Forest-M': 2,  'Forest-L': 6,  'Forest-XL': 1,
  'Stone-XS':  0, 'Stone-S':  5, 'Stone-M':  3,  'Stone-L':  0,  'Stone-XL': 2,
  'Midnight-XS': 3, 'Midnight-S': 1, 'Midnight-M': 0, 'Midnight-L': 4, 'Midnight-XL': 0,
};

export const SALE_PRODUCTS = [2, 3, 5, 7]; // product IDs that are on sale
export const SALE_DISCOUNT = 0.2; // 20% off

export const DELIVERY_ELIGIBLE_CATEGORIES = [
  "men's clothing",
  "women's clothing",
  "jewelery",
  "electronics",
];

export const STATIC_REVIEWS: Review[] = [
  {
    id: 1,
    author: 'Alex M.',
    rating: 5,
    date: 'Jan 12, 2025',
    title: 'Best gear I have ever owned',
    body: 'Absolutely worth every penny. The build quality is exceptional and it performed perfectly on a 3-day trek in the Scottish Highlands. Highly recommend.',
    verified: true,
  },
  {
    id: 2,
    author: 'Priya S.',
    rating: 4,
    date: 'Feb 3, 2025',
    title: 'Great quality, slight sizing issue',
    body: 'The material is top notch and very durable. I sized up as recommended and it fits well. Docking one star because delivery took longer than expected.',
    verified: true,
  },
  {
    id: 3,
    author: 'Jordan K.',
    rating: 5,
    date: 'Mar 18, 2025',
    title: 'Exceeded expectations',
    body: 'I was skeptical at first but this blew me away. Used it on multiple outdoor trips now and it still looks brand new. Customer service was also great when I had a query.',
    verified: false,
  },
];

export const PRODUCT_SPECS: Record<string, string> = {
  Material: '100% Recycled Polyester',
  Weight: '340g',
  'Water Resistance': 'DWR Coated',
  Fit: 'Regular',
  'Care Instructions': 'Machine wash cold',
  Country: 'Made in Portugal',
  Warranty: '2 Years Limited',
};

// Generate multiple thumbnail images using the same product image
export function getProductImages(baseImage: string): string[] {
  return [
    baseImage,
    `${baseImage}?v=1`,
    `${baseImage}?v=2`,
    `${baseImage}?v=3`,
  ];
}
