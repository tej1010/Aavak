import { Product, Category } from '../types';

const sampleReviews = [
  {
    id: 'r1',
    userId: 'u1',
    userName: 'Rajesh Kumar',
    userAvatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    title: 'Excellent quality and fast delivery!',
    comment: 'I am very satisfied with this purchase. The product quality is outstanding and delivery was super fast. Highly recommended!',
    date: '2024-01-15',
    verified: true,
    helpful: 23,
    type: 'text' as const,
    likes: 15
  },
  {
    id: 'r2',
    userId: 'u2',
    userName: 'Priya Sharma',
    userAvatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 4,
    title: 'Good product with minor issues',
    comment: 'Overall a good product. The quality is decent for the price. Had some minor packaging issues but the product itself is fine.',
    date: '2024-01-10',
    verified: true,
    helpful: 12,
    type: 'image' as const,
    media: [
      'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=300',
      'https://images.pexels.com/photos/1649772/pexels-photo-1649772.jpeg?auto=compress&cs=tinysrgb&w=300'
    ],
    likes: 8
  },
  {
    id: 'r3',
    userId: 'u3',
    userName: 'Amit Patel',
    userAvatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    title: 'Amazing product! Check my unboxing video',
    comment: 'This product exceeded my expectations! I made an unboxing video to show how well-packaged it was. Definitely buying again.',
    date: '2024-01-08',
    verified: true,
    helpful: 34,
    type: 'video' as const,
    media: ['https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'],
    likes: 28
  },
  {
    id: 'r4',
    userId: 'u4',
    userName: 'Sneha Gupta',
    userAvatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 3,
    title: 'Average product, could be better',
    comment: 'The product is okay but not exceptional. For the price, I expected better quality. Delivery was on time though.',
    date: '2024-01-05',
    verified: false,
    helpful: 5,
    type: 'text' as const,
    likes: 3
  },
  {
    id: 'r5',
    userId: 'u5',
    userName: 'Vikram Singh',
    userAvatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 4,
    title: 'Great value for money',
    comment: 'Excellent value for the price paid. The product works as expected and the build quality is good. Sharing some photos.',
    date: '2024-01-03',
    verified: true,
    helpful: 18,
    type: 'image' as const,
    media: [
      'https://images.pexels.com/photos/1649773/pexels-photo-1649773.jpeg?auto=compress&cs=tinysrgb&w=300'
    ],
    likes: 12
  }
];

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Latest gadgets, smartphones, laptops, and electronic accessories',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400',
    productCount: 156,
    subcategories: [
      { id: 'smartphones', name: 'Smartphones', productCount: 45 },
      { id: 'laptops', name: 'Laptops & Computers', productCount: 32 },
      { id: 'audio', name: 'Audio & Headphones', productCount: 28 },
      { id: 'cameras', name: 'Cameras & Photography', productCount: 21 },
      { id: 'accessories', name: 'Electronic Accessories', productCount: 30 }
    ]
  },
  {
    id: 'fashion',
    name: 'Fashion & Accessories',
    description: 'Trendy clothing, shoes, bags, and fashion accessories for all',
    image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400',
    productCount: 243,
    subcategories: [
      { id: 'mens-clothing', name: "Men's Clothing", productCount: 78 },
      { id: 'womens-clothing', name: "Women's Clothing", productCount: 89 },
      { id: 'shoes', name: 'Shoes & Footwear', productCount: 45 },
      { id: 'bags', name: 'Bags & Luggage', productCount: 31 },
      { id: 'jewelry', name: 'Jewelry & Watches', productCount: 25 }
    ]
  },
  {
    id: 'home',
    name: 'Home Essentials',
    description: 'Everything you need for your home - furniture, decor, and appliances',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
    productCount: 189,
    subcategories: [
      { id: 'furniture', name: 'Furniture', productCount: 56 },
      { id: 'kitchen', name: 'Kitchen & Dining', productCount: 42 },
      { id: 'decor', name: 'Home Decor', productCount: 38 },
      { id: 'appliances', name: 'Home Appliances', productCount: 34 },
      { id: 'bedding', name: 'Bedding & Bath', productCount: 19 }
    ]
  },
  {
    id: 'grocery',
    name: 'Grocery Deals',
    description: 'Fresh groceries, daily essentials, and food items at best prices',
    image: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=400',
    productCount: 312,
    subcategories: [
      { id: 'fresh-produce', name: 'Fresh Produce', productCount: 89 },
      { id: 'dairy', name: 'Dairy & Eggs', productCount: 45 },
      { id: 'pantry', name: 'Pantry Staples', productCount: 78 },
      { id: 'snacks', name: 'Snacks & Beverages', productCount: 67 },
      { id: 'personal-care', name: 'Personal Care', productCount: 33 }
    ]
  },
  {
    id: 'local',
    name: 'Local Favorites',
    description: 'Discover unique products from local sellers in your area',
    image: 'https://images.pexels.com/photos/1005638/pexels-photo-1005638.jpeg?auto=compress&cs=tinysrgb&w=400',
    productCount: 87,
    subcategories: [
      { id: 'handicrafts', name: 'Handicrafts & Art', productCount: 23 },
      { id: 'local-food', name: 'Local Food Items', productCount: 19 },
      { id: 'textiles', name: 'Traditional Textiles', productCount: 18 },
      { id: 'pottery', name: 'Pottery & Ceramics', productCount: 15 },
      { id: 'spices', name: 'Local Spices & Herbs', productCount: 12 }
    ]
  }
];

export const products: Product[] = [
  // Electronics
  {
    id: 'e1',
    name: 'Wireless Bluetooth Earbuds',
    price: 899,
    originalPrice: 1499,
    discount: 'Save ₹600',
    image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    reviews: 1234,
    seller: 'TechStore Pro',
    category: 'electronics',
    description: 'Premium wireless earbuds with noise cancellation and 24-hour battery life.',
    inStock: true,
    tags: ['BestSeller', 'Fast Selling'],
    detailedReviews: sampleReviews
  },
  {
    id: 'e2',
    name: 'Smartphone 128GB',
    price: 15999,
    originalPrice: 18999,
    discount: '16% Off',
    image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.3,
    reviews: 856,
    seller: 'Mobile Hub',
    category: 'electronics',
    description: 'Latest smartphone with advanced camera and fast processor.',
    inStock: true,
    tags: ['Aavak Recommended', 'Sponsored'],
    detailedReviews: sampleReviews.slice(0, 3)
  },
  {
    id: 'e3',
    name: 'Laptop 15.6" Full HD',
    price: 45999,
    originalPrice: 52999,
    discount: '13% Off',
    image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    reviews: 432,
    seller: 'Computer World',
    category: 'electronics',
    description: 'High-performance laptop perfect for work and gaming.',
    inStock: true,
    tags: ['Aavak Recommended'],
    detailedReviews: sampleReviews.slice(1, 4)
  },
  {
    id: 'e4',
    name: 'Smart Watch Fitness Tracker',
    price: 2999,
    originalPrice: 4999,
    discount: '40% Off',
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.2,
    reviews: 678,
    seller: 'Fitness Tech',
    category: 'electronics',
    description: 'Advanced fitness tracker with heart rate monitoring and GPS.',
    inStock: true,
    tags: ['Fast Selling']
  },
  // Fashion
  {
    id: 'f1',
    name: 'Cotton T-Shirt Combo Pack',
    price: 399,
    originalPrice: 799,
    discount: 'Buy 1 Get 1',
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.1,
    reviews: 2341,
    seller: 'Fashion Hub',
    category: 'fashion',
    description: 'Premium quality cotton t-shirts in various colors and sizes.',
    inStock: true,
    tags: ['BestSeller', 'Fast Selling']
  },
  {
    id: 'f2',
    name: 'Denim Jeans Regular Fit',
    price: 1299,
    originalPrice: 1999,
    discount: '35% Off',
    image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.4,
    reviews: 567,
    seller: 'Denim Co.',
    category: 'fashion',
    description: 'Comfortable regular fit jeans made from premium denim.',
    inStock: true,
    tags: ['Aavak Recommended']
  },
  {
    id: 'f3',
    name: 'Leather Handbag',
    price: 2499,
    originalPrice: 3999,
    discount: '38% Off',
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    reviews: 234,
    seller: 'Luxury Bags',
    category: 'fashion',
    description: 'Elegant leather handbag perfect for office and casual wear.',
    inStock: true,
    tags: ['Sponsored']
  },
  {
    id: 'f4',
    name: 'Running Shoes',
    price: 1899,
    originalPrice: 2999,
    discount: '37% Off',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    reviews: 891,
    seller: 'Sports Zone',
    category: 'fashion',
    description: 'Comfortable running shoes with advanced cushioning technology.',
    inStock: true,
    tags: ['BestSeller', 'Aavak Recommended']
  },
  // Home Essentials
  {
    id: 'h1',
    name: 'Kitchen Essentials Set',
    price: 2499,
    originalPrice: 3570,
    discount: 'Extra 30% Off',
    image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.3,
    reviews: 445,
    seller: 'Home Store',
    category: 'home',
    description: 'Complete kitchen essentials set with all necessary utensils.',
    inStock: true,
    tags: ['Fast Selling']
  },
  {
    id: 'h2',
    name: 'Bed Sheet Set Cotton',
    price: 899,
    originalPrice: 1499,
    discount: '40% Off',
    image: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.2,
    reviews: 678,
    seller: 'Comfort Home',
    category: 'home',
    description: 'Soft and comfortable cotton bed sheet set in various colors.',
    inStock: true,
    tags: ['BestSeller']
  },
  {
    id: 'h3',
    name: 'Table Lamp Modern Design',
    price: 1299,
    originalPrice: 1999,
    discount: '35% Off',
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    reviews: 123,
    seller: 'Decor Plus',
    category: 'home',
    description: 'Modern design table lamp perfect for study and bedroom.',
    inStock: true,
    tags: ['Aavak Recommended', 'Sponsored']
  },
  {
    id: 'h4',
    name: 'Storage Organizer Box',
    price: 599,
    originalPrice: 999,
    discount: '40% Off',
    image: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.1,
    reviews: 234,
    seller: 'Organize It',
    category: 'home',
    description: 'Multi-purpose storage organizer box for home and office use.',
    inStock: true,
    tags: ['Fast Selling']
  },
  // Grocery
  {
    id: 'g1',
    name: 'Organic Rice 5kg',
    price: 299,
    originalPrice: 399,
    discount: '25% Off',
    image: 'https://images.pexels.com/photos/33239/wheat-grain-agriculture-seed.jpg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.4,
    reviews: 567,
    seller: 'Fresh Mart',
    category: 'grocery',
    description: 'Premium quality organic rice, perfect for daily meals.',
    inStock: true,
    tags: ['BestSeller', 'Aavak Recommended']
  },
  {
    id: 'g2',
    name: 'Mixed Dry Fruits 500g',
    price: 899,
    originalPrice: 1299,
    discount: '31% Off',
    image: 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    reviews: 345,
    seller: 'Healthy Foods',
    category: 'grocery',
    description: 'Premium mixed dry fruits pack with almonds, cashews, and more.',
    inStock: true,
    tags: ['Sponsored', 'Fast Selling']
  },
  // Local Favorites
  {
    id: 'l1',
    name: 'Handmade Pottery Set',
    price: 1499,
    originalPrice: 2199,
    discount: '32% Off',
    image: 'https://images.pexels.com/photos/1094767/pexels-photo-1094767.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    reviews: 89,
    seller: 'Local Artisan',
    category: 'local',
    description: 'Beautiful handmade pottery set crafted by local artisans.',
    inStock: true,
    tags: ['Aavak Recommended']
  },
  {
    id: 'l2',
    name: 'Traditional Spice Mix',
    price: 199,
    originalPrice: 299,
    discount: '33% Off',
    image: 'https://images.pexels.com/photos/1340116/pexels-photo-1340116.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    reviews: 156,
    seller: 'Spice Master',
    category: 'local',
    description: 'Authentic traditional spice mix made with local ingredients.',
    inStock: true,
    tags: ['BestSeller', 'Fast Selling']
  }
];