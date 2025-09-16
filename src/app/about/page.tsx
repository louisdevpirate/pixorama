import { Heart, Palette, Users, Leaf } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            L'histoire de Pixorama
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nous croyons que chaque mur peut devenir une œuvre d'art. 
            Découvrez notre mission de démocratiser la créativité murale.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Notre mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Pixorama est né d'une simple idée : transformer les murs en toiles créatives. 
                Nous voulons rendre l'art accessible à tous, en permettant à chacun de créer 
                des œuvres uniques et personnalisées.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Nos stickers carrés colorés sont conçus pour être faciles à utiliser, 
                durables et esthétiques. Que vous soyez débutant ou expert en DIY, 
                Pixorama vous accompagne dans vos projets créatifs.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-8">
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 16 }, (_, i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-sm"
                    style={{
                      backgroundColor: [
                        '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
                        '#FFEAA7', '#DDA0DD', '#FF9F43', '#10AC84',
                        '#5F27CD', '#00D2D3', '#FF6348', '#2ED573',
                        '#1E90FF', '#FF4757', '#2F3542', '#A4B0BE'
                      ][i]
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nos valeurs
            </h2>
            <p className="text-xl text-gray-600">
              Les principes qui guident notre démarche
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Créativité
              </h3>
              <p className="text-gray-600">
                Nous encourageons l'expression artistique et l'innovation dans chaque projet.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Palette className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Qualité
              </h3>
              <p className="text-gray-600">
                Des matériaux premium pour des résultats durables et esthétiques.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Accessibilité
              </h3>
              <p className="text-gray-600">
                L'art doit être accessible à tous, quel que soit le niveau de compétence.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Durabilité
              </h3>
              <p className="text-gray-600">
                Des produits respectueux de l'environnement et conçus pour durer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre équipe
            </h2>
            <p className="text-xl text-gray-600">
              Les créateurs derrière Pixorama
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">ML</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Marie Leroy
              </h3>
              <p className="text-purple-600 font-semibold mb-2">
                Fondatrice & CEO
              </p>
              <p className="text-gray-600">
                Designer de formation, Marie a créé Pixorama pour démocratiser l'art mural.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">TR</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Thomas Roux
              </h3>
              <p className="text-blue-600 font-semibold mb-2">
                Directeur Technique
              </p>
              <p className="text-gray-600">
                Ingénieur passionné par l'innovation, Thomas développe nos produits techniques.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">SM</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Sophie Martin
              </h3>
              <p className="text-green-600 font-semibold mb-2">
                Responsable Créative
              </p>
              <p className="text-gray-600">
                Artiste et créatrice, Sophie imagine nos collections et guides créatifs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
