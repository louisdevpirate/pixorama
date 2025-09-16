import { Filter, Grid, List } from 'lucide-react'

export function ShopHeader() {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Notre boutique
            </h1>
            <p className="text-gray-600">
              Découvrez tous nos packs de stickers pixel art
            </p>
          </div>
          
          <div className="mt-4 md:mt-0 flex items-center gap-4">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button className="p-2 rounded-md bg-white shadow-sm">
                <Grid className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 rounded-md">
                <List className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Filter className="w-4 h-4" />
              <span>Filtres</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
