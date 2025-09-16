'use client'

import { useCart } from '@/contexts/CartContext'
import { EmptyCart } from '@/components/EmptyCart'
import { CartItems } from '@/components/CartItems'
import { CartSummary } from '@/components/CartSummary'

export default function CartPage() {
  const { items, getTotalItems } = useCart()

  const cartIsEmpty = items.length === 0

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">Votre Panier</h1>

        {cartIsEmpty ? (
          <EmptyCart />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <CartItems items={items} />
            </div>
            <div className="lg:col-span-1">
              <CartSummary items={items} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}