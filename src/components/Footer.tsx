import Link from 'next/link'
import { Instagram, Facebook, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="font-bold text-xl">Pixorama</span>
            </Link>
            <p className="text-gray-300 mb-6 max-w-md">
              Transformez vos murs en œuvres pixelisées avec nos stickers carrés colorés. 
              Créez des fresques uniques et personnalisées&nbsp;!
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-gray-300 hover:text-white transition-colors">Boutique</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">À propos</Link></li>
              <li><Link href="/faq" className="text-gray-300 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Informations</h3>
            <ul className="space-y-2">
              <li><Link href="/legal/terms" className="text-gray-300 hover:text-white transition-colors">CGV</Link></li>
              <li><Link href="/legal/privacy" className="text-gray-300 hover:text-white transition-colors">Confidentialité</Link></li>
              <li><Link href="/legal/returns" className="text-gray-300 hover:text-white transition-colors">Retours</Link></li>
              <li><Link href="/legal/shipping" className="text-gray-300 hover:text-white transition-colors">Livraison</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Pixorama. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}