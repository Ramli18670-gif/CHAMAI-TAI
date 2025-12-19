
export enum Category {
  COFFEE = 'Coffee',
  SNACKS = 'Snacks'
}

export enum Temperature {
  HOT = 'Hot',
  ICED = 'Iced'
}

export enum Sweetness {
  LESS = 'Less Sweet',
  NORMAL = 'Normal',
  EXTRA = 'Extra Sweet'
}

export enum OrderStatus {
  PENDING = 'Pending Payment',
  PAID = 'Paid',
  PREPARING = 'Preparing',
  READY = 'Ready to Pick Up',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  available: boolean;
  options?: {
    temperatures?: Temperature[];
    sweetnessLevels?: Sweetness[];
    extraShotPrice?: number;
  };
}

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  temperature?: Temperature;
  sweetness?: Sweetness;
  extraShot: boolean;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  paymentSlip?: string; // Base64 or URL
  pickupMethod: 'Take Away';
}

export type UserRole = 'OWNER' | 'STAFF' | 'CUSTOMER';
