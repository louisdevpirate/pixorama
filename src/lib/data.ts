import { createClient } from '@supabase/supabase-js'
import { Product, Testimonial } from '@/types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Fonctions pour interagir avec Supabase
export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erreur lors de la récupération des produits:', error)
    return []
  }

  return data?.map(product => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: product.price,
    images: product.images || [],
    category: product.category,
    collection: product.collection,
    packSize: product.pack_size,
    colors: product.colors || [],
    inStock: product.in_stock,
    featured: product.featured,
    createdAt: product.created_at,
    updatedAt: product.updated_at
  })) || []
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) {
    console.error('Erreur lors de la récupération du produit:', error)
    return null
  }

  if (!data) return null

  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    price: data.price,
    images: data.images || [],
    category: data.category,
    collection: data.collection,
    packSize: data.pack_size,
    colors: data.colors || [],
    inStock: data.in_stock,
    featured: data.featured,
    createdAt: data.created_at,
    updatedAt: data.updated_at
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('featured', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erreur lors de la récupération des produits phares:', error)
    return []
  }

  return data?.map(product => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: product.price,
    images: product.images || [],
    category: product.category,
    collection: product.collection,
    packSize: product.pack_size,
    colors: product.colors || [],
    inStock: product.in_stock,
    featured: product.featured,
    createdAt: product.created_at,
    updatedAt: product.updated_at
  })) || []
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erreur lors de la récupération des témoignages:', error)
    return []
  }

  return data?.map(testimonial => ({
    id: testimonial.id,
    name: testimonial.name,
    avatar: testimonial.avatar,
    text: testimonial.text,
    rating: testimonial.rating
  })) || []
}

// Fonctions pour la gestion du panier (à implémenter plus tard)
export async function addToCart(userId: string, productId: string, quantity: number) {
  const { data, error } = await supabase
    .from('cart_items')
    .insert([
      {
        user_id: userId,
        product_id: productId,
        quantity: quantity
      }
    ])

  if (error) {
    console.error('Erreur lors de l\'ajout au panier:', error)
    return { success: false, error }
  }

  return { success: true, data }
}

export async function getCartItems(userId: string) {
  const { data, error } = await supabase
    .from('cart_items')
    .select(`
      *,
      products (
        id,
        name,
        slug,
        price,
        images,
        pack_size
      )
    `)
    .eq('user_id', userId)

  if (error) {
    console.error('Erreur lors de la récupération du panier:', error)
    return []
  }

  return data || []
}

// Fonctions pour les commandes (à implémenter plus tard)
export async function createOrder(orderData: {
  userEmail: string
  totalAmount: number
  shippingAddress: any
  items: Array<{
    productId: string
    quantity: number
    price: number
  }>
  stripeSessionId?: string
}) {
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert([
      {
        user_email: orderData.userEmail,
        total_amount: orderData.totalAmount,
        shipping_address: orderData.shippingAddress,
        status: 'pending',
        stripe_session_id: orderData.stripeSessionId,
      }
    ])
    .select()
    .single()

  if (orderError) {
    console.error('Erreur lors de la création de la commande:', orderError)
    return { success: false, error: orderError }
  }

  // Ajouter les articles de commande
  const orderItems = orderData.items.map(item => ({
    order_id: order.id,
    product_id: item.productId,
    quantity: item.quantity,
    price: item.price
  }))

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems)

  if (itemsError) {
    console.error('Erreur lors de l\'ajout des articles:', itemsError)
    return { success: false, error: itemsError }
  }

  return { success: true, order }
}