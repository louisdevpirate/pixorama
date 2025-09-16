'use client'

import { useState } from 'react'
import { Product } from '@/types'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

interface ProductGalleryProps {
  product: Product
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)

  // Mock images - in real app, these would come from product.images
  const images = [
    { id: 1, src: '/products/rainbow-100-1.jpg', alt: `${product.name} - Vue principale` },
    { id: 2, src: '/products/rainbow-100-2.jpg', alt: `${product.name} - Vue détaillée` },
    { id: 3, src: '/products/rainbow-100-3.jpg', alt: `${product.name} - En situation` },
  ]

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden relative group">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-4 gap-3 p-12">
            {product.colors.slice(0, 16).map((color, index) => (
              <div
                key={index}
                className="w-8 h-8 rounded-sm hover:scale-110 transition-transform duration-200"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
        
        {/* Zoom Button */}
        <button
          onClick={() => setIsZoomed(!isZoomed)}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
        >
          <ZoomIn className="w-5 h-5 text-gray-600" />
        </button>

        {/* Navigation Arrows */}
        <button className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors opacity-0 group-hover:opacity-100">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <button className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors opacity-0 group-hover:opacity-100">
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Thumbnail Images */}
      <div className="grid grid-cols-3 gap-4">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => setSelectedImage(index)}
            className={`aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden border-2 transition-colors ${
              selectedImage === index ? 'border-pink-500' : 'border-transparent hover:border-gray-300'
            }`}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="grid grid-cols-2 gap-1 p-2">
                {product.colors.slice(0, 4).map((color, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Color Palette */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <h4 className="font-semibold text-gray-900 mb-3">Palette de couleurs</h4>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((color, index) => (
            <div
              key={index}
              className="w-8 h-8 rounded-lg border-2 border-gray-200 hover:border-gray-400 transition-colors cursor-pointer"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
