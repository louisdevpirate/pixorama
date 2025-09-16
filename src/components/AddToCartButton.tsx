'use client'

import { useState } from 'react'
import { ShoppingCart, Check } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { Product } from '@/types'

interface AddToCartButtonProps {
  product: Product
  packSize: number
  quantity?: number
  disabled?: boolean
}

export function AddToCartButton({ product, packSize, quantity = 1, disabled = false }: AddToCartButtonProps) {
  const [isAdded, setIsAdded] = useState(false)
  const { addItem, isInCart } = useCart()

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0] || '/placeholder-product.jpg',
      price: product.price,
      packSize: packSize,
    })

    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const alreadyInCart = isInCart(product.id)

  return (
    <button
      onClick={handleAddToCart}
      disabled={disabled || isAdded}
      className={`w-full flex items-center justify-center gap-2 font-semibold px-6 py-3 rounded-md shadow-lg transition-all duration-200 text-lg ${
        isAdded || alreadyInCart
          ? 'bg-green-500 text-white cursor-default'
          : 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:from-pink-600 hover:to-purple-700 hover:shadow-xl transform hover:scale-105'
      } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
    >
      {isAdded ? (
        <>
          <Check className="w-5 h-5" />
          Ajouté !
        </>
      ) : alreadyInCart ? (
        <>
          <Check className="w-5 h-5" />
          Dans le panier
        </>
      ) : (
        <>
          <ShoppingCart className="w-5 h-5" />
          Ajouter au panier
        </>
      )}
    </button>
  )
}