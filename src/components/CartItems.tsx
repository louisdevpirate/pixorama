'use client'

import Image from 'next/image'
import Link from 'next/link'
import { CartItem } from '@/types'
import { formatPrice } from '@/lib/utils'
import { Trash2, Minus, Plus } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'

interface CartItemsProps {
  items: CartItem[]
}

export function CartItems({ items }: CartItemsProps) {
  const { updateQuantity, removeItem } = useCart()

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    updateQuantity(productId, newQuantity)
  }

  const handleRemoveItem = (productId: string) => {
    removeItem(productId)
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          Articles dans votre panier
        </h2>

        <div className="space-y-6">
          {items.map((item) => (
            <div key={item.productId} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
              {/* Product Image */}
              <Link href={`/product/${item.slug}`} className="flex-shrink-0">
                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <Link href={`/product/${item.slug}`}>
                  <h3 className="font-semibold text-gray-900 hover:text-pink-600 transition-colors">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-sm text-gray-600 mt-1">
                  {item.packSize} stickers
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-bold text-gray-900">
                    {formatPrice(item.price)}
                  </span>
                  <span className="text-sm text-gray-500">chaque</span>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <Minus className="w-4 h-4 text-gray-600" />
                </button>
                
                <span className="w-12 text-center font-semibold text-gray-900">
                  {item.quantity}
                </span>
                
                <button
                  onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <Plus className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              {/* Total Price */}
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => handleRemoveItem(item.productId)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Continue Shopping */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <Link
            href="/shop"
            className="text-pink-600 hover:text-pink-700 font-medium transition-colors"
          >
            ← Continuer mes achats
          </Link>
        </div>
      </div>
    </div>
  )
}