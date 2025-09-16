'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  const faqs = [
    {
      question: "Comment coller les stickers sur le mur ?",
      answer: "Nos stickers sont conçus pour être faciles à poser. Nettoyez d'abord la surface, puis collez simplement chaque sticker en appuyant fermement. Ils adhèrent parfaitement sur la plupart des surfaces lisses."
    },
    {
      question: "Les stickers tiennent-ils bien sur tous les types de murs ?",
      answer: "Nos stickers adhèrent parfaitement sur les surfaces lisses comme la peinture, le papier peint lisse, le verre et le métal. Pour les surfaces texturées, nous recommandons de tester sur une petite zone d'abord."
    },
    {
      question: "Peut-on retirer les stickers sans abîmer le mur ?",
      answer: "Oui ! Nos stickers sont conçus pour être retirés facilement sans laisser de traces. Pour les retirer, tirez doucement en partant d'un coin. Si nécessaire, utilisez un sèche-cheveux pour ramollir l'adhésif."
    },
    {
      question: "Combien de temps faut-il pour recevoir ma commande ?",
      answer: "Nous expédions généralement vos commandes sous 24-48h. La livraison prend ensuite 3-5 jours ouvrés en France métropolitaine. La livraison est gratuite dès 50€ d'achat."
    },
    {
      question: "Que faire si je ne suis pas satisfait de ma commande ?",
      answer: "Nous offrons une garantie satisfait ou remboursé de 30 jours. Si vous n'êtes pas entièrement satisfait, contactez-nous et nous vous rembourserons ou échangerons votre commande."
    },
    {
      question: "Proposez-vous des guides créatifs ?",
      answer: "Absolument ! Nous proposons des guides téléchargeables gratuits avec des modèles et des idées de créations. Vous pouvez également nous suivre sur nos réseaux sociaux pour plus d'inspiration."
    },
    {
      question: "Les stickers sont-ils résistants à l'eau ?",
      answer: "Nos stickers sont résistants à l'eau une fois collés, mais nous recommandons de ne pas les exposer à des jets d'eau directs. Ils sont parfaits pour les intérieurs et peuvent résister à l'humidité normale d'une pièce."
    },
    {
      question: "Puis-je créer mes propres designs avec vos stickers ?",
      answer: "Bien sûr ! C'est même l'objectif principal de Pixorama. Nos stickers sont conçus pour être combinés librement selon votre créativité. Vous pouvez créer des motifs géométriques, des personnages, des paysages... tout ce que votre imagination vous inspire !"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Questions fréquentes
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trouvez les réponses à vos questions sur nos stickers pixel art, 
            la pose, la livraison et bien plus encore.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  {openItems.includes(index) ? (
                    <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  )}
                </button>
                
                {openItems.includes(index) && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">
              Vous ne trouvez pas votre réponse ?
            </h2>
            <p className="text-pink-100 mb-6">
              Notre équipe est là pour vous aider ! Contactez-nous et nous vous répondrons rapidement.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-pink-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
