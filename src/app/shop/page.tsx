import { ShopHeader } from '@/components/ShopHeader'
import { ProductGrid } from '@/components/ProductGrid'
import { ShopFilters } from '@/components/ShopFilters'
import { getProducts } from '@/lib/data'

export default async function ShopPage() {
  const products = await getProducts()

  return (
    <div className="min-h-screen bg-gray-50">
      <ShopHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <ShopFilters />
          </div>
          
          {/* Products Grid */}
          <div className="flex-1">
            <ProductGrid products={products} />
          </div>
        </div>
      </div>
    </div>
  )
}
