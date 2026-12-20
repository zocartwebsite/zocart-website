export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image_url?: string
  icon?: string
  is_featured?: boolean
  item_count?: number
  created_at?: string
  updated_at?: string
}

export interface Product {
  id: string
  title: string
  slug: string
  description: string
  price: number
  original_price?: number
  discount_percentage?: number
  category_id?: string
  category_slug?: string
  stock: number
  sku?: string
  images: string[]
  thumbnail: string
  rating: number
  review_count: number
  is_featured?: boolean
  is_trending?: boolean
  is_new?: boolean
  tags?: string[]
  specifications?: Record<string, string>
  created_at?: string
  updated_at?: string
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  selectedSize?: string
  selectedColor?: string
}

export interface OrderItem {
  id?: string
  order_id?: string
  product_id: string
  product_title: string
  product_image?: string
  price: number
  quantity: number
  total_price: number
  selected_size?: string
  selected_color?: string
}

export interface ShippingAddress {
  fullName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  pincode: string
  country: string
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'
export type PaymentMethod = 'razorpay' | 'cod' | 'upi'

export interface Order {
  id: string
  order_number: string
  customer_name: string
  customer_email: string
  customer_phone?: string
  shipping_address: ShippingAddress
  subtotal: number
  discount_amount: number
  shipping_fee: number
  total_amount: number
  status: OrderStatus
  payment_status: PaymentStatus
  payment_method: PaymentMethod
  razorpay_order_id?: string
  razorpay_payment_id?: string
  tracking_number?: string
  notes?: string
  created_at: string
  updated_at?: string
  items?: OrderItem[]
}

export interface Banner {
  id: string
  title: string
  subtitle?: string
  badge_text?: string
  image_url: string
  link_url: string
  button_text: string
  is_active: boolean
  display_order: number
  price_tag?: string
  discount_tag?: string
  featured_category?: string
  created_at?: string
  updated_at?: string
}

export interface Review {
  id: string
  product_id: string
  author_name: string
  rating: number
  comment: string
  is_verified: boolean
  created_at: string
}

export interface Coupon {
  id: string
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  min_order_value: number
  is_active: boolean
}

export interface FilterState {
  category?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
  inStockOnly?: boolean
  sortBy?: 'popular' | 'newest' | 'price-low' | 'price-high' | 'rating'
  searchQuery?: string
}
