'use client'

import { useState } from 'react'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { Heart, Star, Truck, Shield, RotateCcw } from 'lucide-react'
import { AddToCartButton } from './AddToCartButton'

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="space-y-6">
      {/* Collection Badge */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-purple-600 uppercase tracking-wide">
          {product.collection}
        </span>
        <div className="flex items-center">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="text-sm text-gray-600 ml-1">4.8 (24 avis)</span>
        </div>
      </div>

      {/* Product Name */}
      <h1 className="text-3xl font-bold text-gray-900">
        {product.name}
      </h1>

      {/* Price */}
      <div className="flex items-center gap-4">
        <span className="text-4xl font-bold text-gray-900">
          {formatPrice(product.price)}
        </span>
        {product.packSize >= 500 && (
          <div className="bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
            Économisez 20%
          </div>
        )}
      </div>

      {/* Description */}
      <div className="prose prose-gray max-w-none">
        <p className="text-lg text-gray-600 leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Product Info */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-semibold text-gray-900">Pack de :</span>
            <span className="text-gray-600 ml-2">{product.packSize} stickers</span>
          </div>
          <div>
            <span className="font-semibold text-gray-900">Couleurs :</span>
            <span className="text-gray-600 ml-2">{product.colors.length}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-900">Catégorie :</span>
            <span className="text-gray-600 ml-2 capitalize">{product.category}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-900">Stock :</span>
            <span className="text-green-600 ml-2 font-semibold">En stock</span>
          </div>
        </div>
      </div>

      {/* Quantity Selector */}
      <div className="flex items-center gap-4">
        <label className="font-semibold text-gray-900">Quantité :</label>
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3 py-2 hover:bg-gray-100 transition-colors"
          >
            -
          </button>
          <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-3 py-2 hover:bg-gray-100 transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <AddToCartButton product={product} packSize={product.packSize} quantity={quantity} />
        
        <button className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
          <Heart className="w-5 h-5" />
          Ajouter aux favoris
        </button>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <Truck className="w-6 h-6 text-green-600" />
          <div>
            <div className="font-semibold text-gray-900">Livraison gratuite</div>
            <div className="text-sm text-gray-600">Dès 50€ d'achat</div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-blue-600" />
          <div>
            <div className="font-semibold text-gray-900">Garantie qualité</div>
            <div className="text-sm text-gray-600">Stickers premium</div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <RotateCcw className="w-6 h-6 text-purple-600" />
          <div>
            <div className="font-semibold text-gray-900">Retour facile</div>
            <div className="text-sm text-gray-600">30 jours</div>
          </div>
        </div>
      </div>
    </div>
  )
}
