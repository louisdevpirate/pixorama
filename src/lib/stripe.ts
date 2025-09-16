import Stripe from 'stripe'

// Configuration Stripe côté serveur
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
})

// Configuration Stripe côté client
export const getStripe = () => {
  if (typeof window !== 'undefined') {
    const { loadStripe } = require('@stripe/stripe-js')
    return loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
  }
  return null
}

// Types pour les paiements
export interface CreateCheckoutSessionParams {
  items: Array<{
    productId: string
    name: string
    price: number
    quantity: number
    packSize: number
  }>
  customerEmail?: string
  successUrl: string
  cancelUrl: string
}

// Fonction pour créer une session de checkout
export async function createCheckoutSession({
  items,
  customerEmail,
  successUrl,
  cancelUrl,
}: CreateCheckoutSessionParams) {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items.map(item => ({
        price_data: {
          currency: 'eur',
          product_data: {
            name: `${item.name} (${item.packSize} stickers)`,
            description: `Pack de ${item.packSize} stickers`,
          },
          unit_amount: Math.round(item.price * 100), // Convertir en centimes
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: customerEmail,
      metadata: {
        items: JSON.stringify(items),
      },
    })

    return { sessionId: session.id, url: session.url }
  } catch (error) {
    console.error('Erreur lors de la création de la session Stripe:', error)
    throw error
  }
}

// Fonction pour récupérer une session
export async function getCheckoutSession(sessionId: string) {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    return session
  } catch (error) {
    console.error('Erreur lors de la récupération de la session:', error)
    throw error
  }
}

// Fonction pour créer un produit Stripe
export async function createStripeProduct(productData: {
  name: string
  description: string
  images?: string[]
}) {
  try {
    const product = await stripe.products.create({
      name: productData.name,
      description: productData.description,
      images: productData.images,
    })
    return product
  } catch (error) {
    console.error('Erreur lors de la création du produit Stripe:', error)
    throw error
  }
}

// Fonction pour créer un prix Stripe
export async function createStripePrice(productId: string, price: number) {
  try {
    const stripePrice = await stripe.prices.create({
      product: productId,
      unit_amount: Math.round(price * 100), // Convertir en centimes
      currency: 'eur',
    })
    return stripePrice
  } catch (error) {
    console.error('Erreur lors de la création du prix Stripe:', error)
    throw error
  }
}
