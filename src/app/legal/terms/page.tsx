export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Conditions Générales de Vente
          </h1>

          <div className="prose prose-gray max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Objet</h2>
              <p className="text-gray-600 leading-relaxed">
                Les présentes conditions générales de vente s'appliquent à toutes les commandes 
                passées sur le site pixorama.fr. Elles régissent les relations contractuelles 
                entre Pixorama et ses clients.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Commandes</h2>
              <p className="text-gray-600 leading-relaxed">
                Toute commande implique l'acceptation sans réserve des présentes conditions. 
                Pixorama se réserve le droit d'annuler ou de refuser toute commande d'un client 
                avec lequel il existerait un litige relatif au paiement d'une commande antérieure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Prix et Paiement</h2>
              <p className="text-gray-600 leading-relaxed">
                Les prix sont indiqués en euros TTC. Le paiement s'effectue par carte bancaire 
                via notre partenaire Stripe. Le paiement est exigible à la commande.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Livraison</h2>
              <p className="text-gray-600 leading-relaxed">
                Les commandes sont expédiées sous 24-48h. Les délais de livraison sont de 3-5 jours 
                ouvrés en France métropolitaine. La livraison est gratuite dès 50€ d'achat.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Retours et Remboursements</h2>
              <p className="text-gray-600 leading-relaxed">
                Vous disposez d'un délai de 30 jours pour retourner vos produits. 
                Les produits doivent être retournés dans leur emballage d'origine. 
                Les frais de retour sont à votre charge, sauf en cas de produit défectueux.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Responsabilité</h2>
              <p className="text-gray-600 leading-relaxed">
                Pixorama ne saurait être tenu responsable des dommages indirects résultant 
                de l'utilisation des produits vendus.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Droit applicable</h2>
              <p className="text-gray-600 leading-relaxed">
                Les présentes conditions sont soumises au droit français. 
                En cas de litige, les tribunaux français seront seuls compétents.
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
