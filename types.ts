export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: ProductCategory;
  addedAt: number;
}

export enum ProductCategory {
  COOKWARE = 'Cookware',
  APPLIANCES = 'Appliances',
  UTENSILS = 'Utensils',
  DINING = 'Dining',
  STORAGE = 'Storage'
}

export interface CartItem extends Product {
  quantity: number;
}
