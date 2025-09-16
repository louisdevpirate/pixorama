import Link from 'next/link'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { ShoppingCart, Star, Heart } from 'lucide-react'

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div>
      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm text-gray-600">
          {products.length} produit{products.length > 1 ? 's' : ''} trouvé{products.length > 1 ? 's' : ''}
        </div>
        
        <div className="flex items-center gap-4">
          <select className="text-sm border border-gray-300 rounded-md px-3 py-2 bg-white">
            <option>Trier par pertinence</option>
            <option>Prix croissant</option>
            <option>Prix décroissant</option>
            <option>Plus récents</option>
            <option>Mieux notés</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
            {/* Product Image */}
            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-4 gap-2 p-8">
                  {product.colors.slice(0, 16).map((color, index) => (
                    <div
                      key={index}
                      className="w-6 h-6 rounded-sm group-hover:scale-110 transition-transform duration-200"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              
              {/* Badges */}
              <div className="absolute top-4 left-4">
                {product.featured && (
                  <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                    Populaire
                  </span>
                )}
              </div>
              
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
                {product.packSize} stickers
              </div>

              {/* Wishlist Button */}
              <button className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors opacity-0 group-hover:opacity-100">
                <Heart className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-6">
              {/* Collection Badge */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-purple-600 uppercase tracking-wide">
                  {product.collection}
                </span>
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600 ml-1">4.8</span>
                </div>
              </div>
              
              {/* Product Name */}
              <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                {product.name}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
                {product.description}
              </p>
              
              {/* Price and CTA */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.packSize >= 500 && (
                    <div className="text-xs text-green-600 font-medium">
                      Économisez 20%
                    </div>
                  )}
                </div>
                
                <Link
                  href={`/product/${product.slug}`}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold px-4 py-2 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all transform hover:scale-105 text-sm"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Voir
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <button className="inline-flex items-center gap-2 bg-gray-900 text-white font-semibold px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors">
          Charger plus de produits
        </button>
      </div>
    </div>
  )
}
