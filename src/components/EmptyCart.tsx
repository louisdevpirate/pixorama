import Link from 'next/link'
import { ShoppingBag, ArrowRight } from 'lucide-react'

export function EmptyCart() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-12 h-12 text-gray-400" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Votre panier est vide
        </h1>
        
        <p className="text-gray-600 mb-8">
          Découvrez nos packs de stickers pixel art et commencez à créer vos œuvres murales !
        </p>
        
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold px-8 py-4 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all transform hover:scale-105"
        >
          Découvrir nos produits
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  )
}
