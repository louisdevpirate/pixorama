'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CheckCircle, Package, Truck, Mail } from 'lucide-react'
import Link from 'next/link'

export default function OrderSuccessPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [orderDetails, setOrderDetails] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const sessionId = searchParams.get('session_id')

  useEffect(() => {
    if (sessionId) {
      // Récupérer les détails de la commande
      fetchOrderDetails(sessionId)
    } else {
      // Rediriger vers la boutique si pas de session_id
      router.push('/shop')
    }
  }, [sessionId, router])

  const fetchOrderDetails = async (sessionId: string) => {
    try {
      const response = await fetch(`/api/order-details?session_id=${sessionId}`)
      const data = await response.json()
      
      if (data.order) {
        setOrderDetails(data.order)
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des détails:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          {/* Icône de succès */}
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>

          {/* Message de succès */}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Commande confirmée !
          </h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Merci pour votre achat ! Votre commande a été traitée avec succès.
          </p>

          {/* Détails de la commande */}
          {orderDetails && (
            <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Détails de votre commande</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Numéro de commande</h3>
                  <p className="text-gray-600 font-mono">#{orderDetails.id}</p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Email de confirmation</h3>
                  <p className="text-gray-600">{orderDetails.user_email}</p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Montant total</h3>
                  <p className="text-gray-600 font-semibold">€{orderDetails.total_amount}</p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Statut</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Confirmée
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Prochaines étapes */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Prochaines étapes</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-blue-100 rounded-full p-3 mb-3">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900 mb-2">Email de confirmation</h3>
                <p className="text-sm text-gray-600">
                  Vous recevrez un email de confirmation avec tous les détails de votre commande.
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="bg-purple-100 rounded-full p-3 mb-3">
                  <Package className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-medium text-gray-900 mb-2">Préparation</h3>
                <p className="text-sm text-gray-600">
                  Votre commande sera préparée et expédiée sous 1-2 jours ouvrés.
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="bg-green-100 rounded-full p-3 mb-3">
                  <Truck className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-medium text-gray-900 mb-2">Livraison</h3>
                <p className="text-sm text-gray-600">
                  Livraison estimée sous 3-5 jours ouvrés avec suivi de colis.
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard"
              className="bg-pink-500 text-white px-6 py-3 rounded-md hover:bg-pink-600 transition-colors font-medium"
            >
              Voir mes commandes
            </Link>
            
            <Link
              href="/shop"
              className="bg-gray-100 text-gray-900 px-6 py-3 rounded-md hover:bg-gray-200 transition-colors font-medium"
            >
              Continuer mes achats
            </Link>
          </div>

          {/* Support */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Des questions ? Contactez notre{' '}
              <Link href="/contact" className="text-pink-600 hover:text-pink-500 font-medium">
                service client
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
