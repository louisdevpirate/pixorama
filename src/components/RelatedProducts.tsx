import Link from 'next/link'
import { getProducts } from '@/lib/data'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { ShoppingCart, Star } from 'lucide-react'

interface RelatedProductsProps {
  currentProduct: Product
}

export async function RelatedProducts({ currentProduct }: RelatedProductsProps) {
  const allProducts = await getProducts()
  const relatedProducts = allProducts
    .filter(product => 
      product.id !== currentProduct.id && 
      (product.collection === currentProduct.collection || product.category === currentProduct.category)
    )
    .slice(0, 4)

  if (relatedProducts.length === 0) return null

  return (
    <div className="border-t border-gray-200 pt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">
        Produits similaires
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.slug}`}
            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
          >
            {/* Product Image */}
            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-4 gap-2 p-6">
                  {product.colors.slice(0, 16).map((color, index) => (
                    <div
                      key={index}
                      className="w-4 h-4 rounded-sm group-hover:scale-110 transition-transform duration-200"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-gray-700">
                {product.packSize}
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-purple-600 uppercase tracking-wide">
                  {product.collection}
                </span>
                <div className="flex items-center">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span className="text-xs text-gray-600 ml-1">4.8</span>
                </div>
              </div>
              
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-sm">
                {product.name}
              </h3>
              
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
                
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <ShoppingCart className="w-4 h-4 text-gray-600" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
