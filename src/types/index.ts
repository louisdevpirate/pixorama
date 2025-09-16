export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  images: string[]
  category: 'packs' | 'kits' | 'accessories'
  collection: 'rainbow' | 'monochrome' | 'nature' | 'gaming' | 'custom'
  packSize: number
  colors: string[]
  inStock: boolean
  featured: boolean
  createdAt: string
  updatedAt: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

export interface Order {
  id: string
  email: string
  items: CartItem[]
  total: number
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled'
  shippingAddress: ShippingAddress
  createdAt: string
  stripeSessionId?: string
}

export interface ShippingAddress {
  firstName: string
  lastName: string
  address: string
  city: string
  postalCode: string
  country: string
  phone?: string
}
