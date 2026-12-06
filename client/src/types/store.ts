export type UserRole = 'customer' | 'admin';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  isDefault?: boolean;
}

export interface StoreUser {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: UserRole;
  addresses?: ShippingAddress[];
  createdAt?: string;
}

export interface StoreProduct {
  _id?: string;
  id?: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  description: string;
  createdAt?: string;
}

export interface ProductColorOption {
  id: string;
  name: string;
  hex: string;
  image: string;
  gallery?: string[];
  skuSuffix: string;
  availabilityNote?: string;
}

export interface ProductSecondaryOption {
  value: string;
  label: string;
  note?: string;
  available: boolean;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  verified: boolean;
  date: string;
  variantUsed: string;
  comment: string;
}

export interface ExtendedCatalogDetails {
  brand: string;
  sku: string;
  tagline: string;
  rating?: number;
  reviewCount?: number;
  mrp?: number;
  gallery: string[];
  colors: ProductColorOption[];
  optionLabel: string;
  optionGuide?: string;
  options: ProductSecondaryOption[];
  highlights: string[];
  specs: ProductSpecRow[];
  reviews: ProductReview[];
  shippingEstimate: string;
  returnPolicy: string;
}

export interface CartItem {
  product: StoreProduct;
  quantity: number;
  lineTotal: number;
}

export interface StoreCart {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus =
  | 'pending'
  | 'created'
  | 'paid'
  | 'captured'
  | 'failed';

export interface OrderItem {
  product?: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface StoreOrder {
  _id: string;
  customer?: {
    name?: string;
    email?: string;
  };
  items: OrderItem[];
  shippingAddress?: ShippingAddress;
  totalAmount: number;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
}

export interface StorePayment {
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  paymentStatus?: PaymentStatus;
}

export interface ConfirmedOrderState {
  order: StoreOrder;
  payment?: StorePayment;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  pendingOrders: number;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error';
}
