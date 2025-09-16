import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50 py-20 lg:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-4 h-4 bg-pink-500 rounded-sm"></div>
        <div className="absolute top-20 left-20 w-4 h-4 bg-purple-500 rounded-sm"></div>
        <div className="absolute top-30 left-30 w-4 h-4 bg-cyan-500 rounded-sm"></div>
        <div className="absolute top-40 left-40 w-4 h-4 bg-pink-500 rounded-sm"></div>
        <div className="absolute top-50 left-50 w-4 h-4 bg-purple-500 rounded-sm"></div>
        
        <div className="absolute bottom-10 right-10 w-4 h-4 bg-cyan-500 rounded-sm"></div>
        <div className="absolute bottom-20 right-20 w-4 h-4 bg-pink-500 rounded-sm"></div>
        <div className="absolute bottom-30 right-30 w-4 h-4 bg-purple-500 rounded-sm"></div>
        <div className="absolute bottom-40 right-40 w-4 h-4 bg-cyan-500 rounded-sm"></div>
        <div className="absolute bottom-50 right-50 w-4 h-4 bg-pink-500 rounded-sm"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-pink-500 mr-2" />
            <span className="text-pink-600 font-semibold text-lg">Nouveau concept</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Transformez vos murs en
            <span className="block bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              œuvres pixelisées
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Créez des fresques uniques avec nos stickers carrés colorés. 
            Du DIY créatif à la croisée de l'art et du jeu !
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold px-8 py-4 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all transform hover:scale-105 text-lg shadow-lg"
            >
              Découvrir nos packs
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-white text-gray-700 font-semibold px-8 py-4 rounded-lg hover:bg-gray-50 transition-colors text-lg border border-gray-200"
            >
              En savoir plus
            </Link>
          </div>
          
          <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-gray-500">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Livraison gratuite dès 50€
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              Retour sous 30 jours
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
              Qualité premium
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}