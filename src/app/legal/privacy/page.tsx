export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Politique de Confidentialité
          </h1>

          <div className="prose prose-gray max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Collecte des données</h2>
              <p className="text-gray-600 leading-relaxed">
                Pixorama collecte les données personnelles que vous nous communiquez 
                lors de vos commandes et de votre navigation sur notre site. 
                Ces données incluent vos informations de contact et de livraison.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Utilisation des données</h2>
              <p className="text-gray-600 leading-relaxed">
                Vos données personnelles sont utilisées pour traiter vos commandes, 
                vous contacter concernant votre commande, et améliorer nos services. 
                Nous ne vendons jamais vos données à des tiers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Cookies</h2>
              <p className="text-gray-600 leading-relaxed">
                Notre site utilise des cookies pour améliorer votre expérience de navigation 
                et analyser le trafic. Vous pouvez désactiver les cookies dans les paramètres 
                de votre navigateur.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Sécurité</h2>
              <p className="text-gray-600 leading-relaxed">
                Nous mettons en œuvre des mesures de sécurité appropriées pour protéger 
                vos données personnelles contre tout accès non autorisé, altération, 
                divulgation ou destruction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Vos droits</h2>
              <p className="text-gray-600 leading-relaxed">
                Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, 
                de suppression et de portabilité de vos données. Vous pouvez exercer 
                ces droits en nous contactant à contact@pixorama.fr.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Contact</h2>
              <p className="text-gray-600 leading-relaxed">
                Pour toute question concernant cette politique de confidentialité, 
                vous pouvez nous contacter à l'adresse contact@pixorama.fr.
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
