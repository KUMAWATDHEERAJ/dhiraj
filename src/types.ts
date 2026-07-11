export interface PriceSlab {
  minQty: number;
  maxQty: number | null; // null represents "+" (e.g. 72+)
  price: number;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  variant: string;
  mrp: number;
  wholesalePrice: number; // Base wholesale price
  discountPercentage: number;
  minOrderQuantity: number;
  stock: number;
  imageUrl: string;
  category: string;
  sku: string;
  priceSlabs?: PriceSlab[];
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  description?: string;
  rating?: number;
}

export interface User {
  id: string;
  name: string;
  businessName: string;
  mobile: string;
  gstNumber?: string;
  addresses: Address[];
  isApproved?: boolean;
}

export interface Address {
  id: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderItem {
  productId: string;
  brand: string;
  name: string;
  variant: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  savedAmount: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  userId: string;
  businessName: string;
  customerName: string;
  mobile: string;
  gstNumber?: string;
  address: Address;
  items: OrderItem[];
  subtotal: number;
  gst: number;
  shipping: number;
  discount: number;
  total: number;
  status: 'Pending' | 'Approved' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentMethod: string;
  createdAt: string;
}

export interface Offer {
  code: string;
  discount: number; // percentage or flat
  type: 'percentage' | 'flat';
  minOrder: number;
  description: string;
}
