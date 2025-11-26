export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tags: string[];
  isChristmasSpecial: boolean;
  isAvailable: boolean;
  sizes?: { name: string; priceModifier: number }[];
  spiceLevels?: string[];
}

export interface CartItem {
  dish: MenuItem;
  quantity: number;
  size?: string;
  spiceLevel?: string;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: CustomerInfo;
  status: OrderStatus;
  total: number;
  deliveryFee: number;
  createdAt: Date;
  estimatedDelivery: string;
  giftMessage?: string;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  address: string;
  deliveryTime: 'asap' | string;
  paymentMethod: 'cash' | 'card';
}

export type OrderStatus = 'received' | 'cooking' | 'packed' | 'on-the-sleigh' | 'delivered';

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface AiRecommendation {
  dishes: MenuItem[];
  message: string;
  totalCost: number;
}

export interface AiCopyResult {
  original: string;
  improved: string;
  style: string;
}

