import { NextRequest, NextResponse } from 'next/server'
import { getCheckoutSession } from '@/lib/stripe'
import { supabase } from '@/lib/data'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('session_id')

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID manquant' },
        { status: 400 }
      )
    }

    // Récupérer la session Stripe
    const session = await getCheckoutSession(sessionId)

    if (!session) {
      return NextResponse.json(
        { error: 'Session introuvable' },
        { status: 404 }
      )
    }

    // Récupérer la commande depuis Supabase
    const { data: order, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (
          *,
          products (
            name,
            slug,
            images
          )
        )
      `)
      .eq('stripe_session_id', sessionId)
      .single()

    if (error) {
      console.error('Erreur lors de la récupération de la commande:', error)
      return NextResponse.json(
        { error: 'Erreur lors de la récupération de la commande' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      order,
      session: {
        id: session.id,
        payment_status: session.payment_status,
        customer_email: session.customer_email,
      },
    })
  } catch (error) {
    console.error('Erreur API order-details:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des détails' },
      { status: 500 }
    )
  }
}
