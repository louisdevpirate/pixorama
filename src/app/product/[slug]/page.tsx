import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug } from '@/lib/data'
import { ProductDetails } from '@/components/ProductDetails'
import { ProductGallery } from '@/components/ProductGallery'
import { RelatedProducts } from '@/components/RelatedProducts'

interface ProductPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-gray-900">Accueil</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-gray-900">Boutique</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Gallery */}
          <ProductGallery product={product} />
          
          {/* Product Details */}
          <ProductDetails product={product} />
        </div>

        {/* Related Products */}
        <RelatedProducts currentProduct={product} />
      </div>
    </div>
  )
}
