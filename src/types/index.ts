export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface SizeOption {
  label: string;
  stock: number;
}

export interface CartItem {
  productId: number;
  color: string;
  size: string;
  quantity: number;
  price: number;
  title: string;
  image: string;
}

export type StockStatus = 'available' | 'low-stock' | 'sold-out';

export interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}
