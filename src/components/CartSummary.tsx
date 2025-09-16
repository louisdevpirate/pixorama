'use client'

import { CartItem } from '@/types'
import { formatPrice } from '@/lib/utils'
import { ArrowRight, Truck, Shield } from 'lucide-react'
import Link from 'next/link'

interface CartSummaryProps {
  items: CartItem[]
}

export function CartSummary({ items }: CartSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal >= 50 ? 0 : 4.90
  const total = subtotal + shipping

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        Résumé de la commande
      </h2>

      {/* Order Summary */}
      <div className="space-y-4 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Sous-total ({items.length} article{items.length > 1 ? 's' : ''})</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        
        <div className="flex justify-between text-gray-600">
          <span>Livraison</span>
          <span>
            {shipping === 0 ? (
              <span className="text-green-600 font-semibold">Gratuite</span>
            ) : (
              formatPrice(shipping)
            )}
          </span>
        </div>
        
        {subtotal < 50 && (
          <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
            Ajoutez {formatPrice(50 - subtotal)} pour bénéficier de la livraison gratuite
          </div>
        )}
        
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <Link
        href="/checkout"
        className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold px-6 py-4 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all transform hover:scale-105 mb-4"
      >
        Passer la commande
        <ArrowRight className="w-5 h-5" />
      </Link>

      {/* Security Features */}
      <div className="space-y-3 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-green-600" />
          <span>Paiement sécurisé</span>
        </div>
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-blue-600" />
          <span>Livraison sous 3-5 jours</span>
        </div>
      </div>

      {/* Promo Code */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Code promo"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          />
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
            Appliquer
          </button>
        </div>
      </div>
    </div>
  )
}
