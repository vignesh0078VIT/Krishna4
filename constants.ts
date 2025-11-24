import { Product, ProductCategory } from './types';

export const ADMIN_PASSWORD = "krishna123456123456"; // Simple password for demo purposes

// Placeholder Logo (Stylized 'K' in Amber/White)
// Replace this string with the URL of your actual logo image (e.g., "https://your-site.com/logo.png")
export const LOGO_URL = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%23d97706'/%3E%3Cpath d='M35 25 V75 M35 50 L75 25 M35 50 L75 75' stroke='white' stroke-width='10' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Royal Copper Bottom Kadai',
    price: 45.99,
    description: 'Experience the tradition of Indian cooking with our heavy-bottomed copper Kadai. Perfect for slow cooking curries and frying, ensuring even heat distribution for culinary perfection.',
    imageUrl: 'https://images.unsplash.com/photo-1604323990536-e3449c04a088?auto=format&fit=crop&q=80&w=800',
    category: ProductCategory.COOKWARE,
    addedAt: Date.now()
  },
  {
    id: '2',
    name: 'Professional Chef Knife Set',
    price: 129.50,
    description: 'Forged from high-carbon stainless steel, this 5-piece set offers precision cutting for every kitchen task. Ergonomic handles ensure comfort during long prep sessions.',
    imageUrl: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&q=80&w=800',
    category: ProductCategory.UTENSILS,
    addedAt: Date.now() - 10000
  },
  {
    id: '3',
    name: 'Smart Digital Air Fryer',
    price: 89.99,
    description: 'Cook healthier meals with up to 90% less oil. Our digital air fryer features 8 presets, a non-stick basket, and rapid air circulation technology for crispy results.',
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-d6a7a5572f87?auto=format&fit=crop&q=80&w=800',
    category: ProductCategory.APPLIANCES,
    addedAt: Date.now() - 20000
  },
  {
    id: '4',
    name: 'Ceramic Dinner Set (16pc)',
    price: 75.00,
    description: 'Elegant, handcrafted ceramic dinnerware that brings sophistication to your table. Microwave and dishwasher safe, perfect for both everyday use and special occasions.',
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    category: ProductCategory.DINING,
    addedAt: Date.now() - 30000
  }
];

export const CATEGORIES = Object.values(ProductCategory);