'use client'

import { useState } from 'react'
import { ChevronDown, X } from 'lucide-react'

export function ShopFilters() {
  const [isOpen, setIsOpen] = useState(false)

  const categories = [
    { id: 'all', name: 'Tous les produits', count: 12 },
    { id: 'packs', name: 'Packs de stickers', count: 8 },
    { id: 'kits', name: 'Kits thématiques', count: 3 },
    { id: 'accessories', name: 'Accessoires', count: 1 }
  ]

  const collections = [
    { id: 'all', name: 'Toutes les collections', count: 12 },
    { id: 'rainbow', name: 'Rainbow', count: 4 },
    { id: 'monochrome', name: 'Monochrome', count: 2 },
    { id: 'nature', name: 'Nature', count: 3 },
    { id: 'gaming', name: 'Gaming', count: 3 }
  ]

  const packSizes = [
    { id: 'all', name: 'Toutes les tailles', count: 12 },
    { id: '100', name: '100 stickers', count: 6 },
    { id: '200', name: '200 stickers', count: 3 },
    { id: '500', name: '500 stickers', count: 3 }
  ]

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Filtres</h3>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-1 hover:bg-gray-100 rounded"
          >
            <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      <div className={`p-4 space-y-6 ${isOpen ? 'block' : 'hidden lg:block'}`}>
        {/* Categories */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Catégorie</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <label key={category.id} className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-gray-700">{category.name}</span>
                <span className="text-xs text-gray-500">({category.count})</span>
              </label>
            ))}
          </div>
        </div>

        {/* Collections */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Collection</h4>
          <div className="space-y-2">
            {collections.map((collection) => (
              <label key={collection.id} className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-gray-700">{collection.name}</span>
                <span className="text-xs text-gray-500">({collection.count})</span>
              </label>
            ))}
          </div>
        </div>

        {/* Pack Sizes */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Taille du pack</h4>
          <div className="space-y-2">
            {packSizes.map((size) => (
              <label key={size.id} className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-gray-700">{size.name}</span>
                <span className="text-xs text-gray-500">({size.count})</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Prix</h4>
          <div className="space-y-2">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">Moins de 25€</span>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">25€ - 50€</span>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">Plus de 50€</span>
            </label>
          </div>
        </div>

        {/* Clear Filters */}
        <div className="pt-4 border-t border-gray-200">
          <button className="w-full text-sm text-gray-600 hover:text-gray-900 flex items-center justify-center gap-2">
            <X className="w-4 h-4" />
            Effacer tous les filtres
          </button>
        </div>
      </div>
    </div>
  )
}
