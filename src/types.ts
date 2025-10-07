export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  rating: number;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Category = 'all' | 'dogs' | 'cats' | 'birds' | 'fish' | 'small-pets';
