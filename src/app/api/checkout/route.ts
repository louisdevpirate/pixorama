import { NextRequest, NextResponse } from 'next/server'
import { createCheckoutSession } from '@/lib/stripe'
import { createOrder } from '@/lib/data'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { items, shippingInfo, successUrl, cancelUrl } = body

    // Validation des données
    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Aucun article dans le panier' },
        { status: 400 }
      )
    }

    if (!shippingInfo.email || !shippingInfo.firstName || !shippingInfo.lastName) {
      return NextResponse.json(
        { error: 'Informations de livraison incomplètes' },
        { status: 400 }
      )
    }

    // Créer la session Stripe Checkout
    const { sessionId, url } = await createCheckoutSession({
      items,
      customerEmail: shippingInfo.email,
      successUrl,
      cancelUrl,
    })

    // Sauvegarder la commande en base (statut "pending")
    const orderData = {
      userEmail: shippingInfo.email,
      totalAmount: items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0),
      shippingAddress: shippingInfo,
      items: items.map((item: any) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      })),
      stripeSessionId: sessionId,
    }

    const { order } = await createOrder(orderData)

    return NextResponse.json({
      sessionId,
      url,
      orderId: order.id,
    })
  } catch (error) {
    console.error('Erreur API checkout:', error)
    return NextResponse.json(
      { error: 'Erreur lors du traitement de la commande' },
      { status: 500 }
    )
  }
}
