export interface Shop {
  id: string;
  name: string;
  imageUrl?: string;
  rating: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
  category: string;
  shopId: string;
}

export interface PaginatedProducts {
  data: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  shopName?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  totalPrice: number;
  items: OrderItem[];
  shopId: string;
  couponCode?: string;
  discount: number;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  name: string;
  imageUrl?: string;
  discountPercent: number;
}

export type SortOption = 'price_asc' | 'price_desc' | 'name_asc';
