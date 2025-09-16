import { Download, Palette, Heart } from 'lucide-react'

export function HowItWorks() {
  const steps = [
    {
      icon: Download,
      title: "1. Choisissez vos packs",
      description: "Sélectionnez les couleurs et quantités qui vous inspirent pour votre projet pixel art."
    },
    {
      icon: Palette,
      title: "2. Composez votre œuvre",
      description: "Collez vos stickers carrés sur le mur selon votre imagination ou nos guides créatifs."
    },
    {
      icon: Heart,
      title: "3. Admirez le résultat",
      description: "Profitez de votre création unique et partagez-la avec vos proches !"
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Créer votre fresque pixel art en 3 étapes simples
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-pink-500 to-purple-600 transform translate-x-4"></div>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {step.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white rounded-xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Besoin d'inspiration ?
            </h3>
            <p className="text-gray-600 mb-6">
              Téléchargez nos guides créatifs gratuits avec des modèles et des idées pour commencer vos créations.
            </p>
            <button className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold px-6 py-3 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all">
              <Download className="w-5 h-5" />
              Télécharger les guides
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
