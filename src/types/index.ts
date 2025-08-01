export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  image: string;
  rating: number;
  reviews: number;
  seller: string;
  category: string;
  description: string;
  inStock: boolean;
  tags?: string[];
  detailedReviews?: Review[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  helpful: number;
  type: 'text' | 'image' | 'video';
  media?: string[];
  likes: number;
}

export interface Subcategory {
  id: string;
  name: string;
  productCount: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  subcategories?: Subcategory[];
}