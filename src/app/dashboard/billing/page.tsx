'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  FileText, 
  CreditCard, 
  ArrowLeft,
  Check,
  AlertCircle,
  ExternalLink,
  Zap,
  Calendar,
  Receipt,
  X
} from 'lucide-react'
import Link from 'next/link'

interface SubscriptionData {
  status: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
  isActive: boolean
}

export default function BillingPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    fetchSubscription()
  }, [])

  const fetchSubscription = async () => {
    try {
      const res = await fetch('/api/user')
      if (res.status === 401) {
        router.push('/login')
        return
      }
      if (res.ok) {
        const data = await res.json()
        setSubscription(data.subscription)
      }
    } catch (err) {
      console.error('Error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleManageBilling = async () => {
    setIsProcessing(true)
    try {
      const res = await fetch('/api/stripe/portal', { method: 'POST' })
      if (res.ok) {
        const data = await res.json()
        window.location.href = data.url
      } else {
        throw new Error('Erreur lors de la redirection')
      }
    } catch (err) {
      setError('Impossible d\'accéder au portail de facturation')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCancelSubscription = async () => {
    if (!confirm('Êtes-vous sûr de vouloir annuler votre abonnement ? Vous conserverez l\'accès jusqu\'à la fin de la période en cours.')) {
      return
    }

    setIsProcessing(true)
    try {
      const res = await fetch('/api/stripe/cancel', { method: 'POST' })
      if (res.ok) {
        setSuccess('Abonnement annulé. Vous conservez l\'accès jusqu\'à la fin de la période.')
        fetchSubscription()
      } else {
        throw new Error('Erreur lors de l\'annulation')
      }
    } catch (err) {
      setError('Impossible d\'annuler l\'abonnement')
    } finally {
      setIsProcessing(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-[#635bff] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <header className="glass-dark border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" />
            Retour au dashboard
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#635bff] to-[#00d4ff] flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white">Facturation</h1>
              <p className="text-gray-400">Gérez votre abonnement et vos factures</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-300 flex-1">{error}</p>
            <button onClick={() => setError(null)} className="text-red-400"><X className="w-5 h-5" /></button>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center gap-3">
            <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
            <p className="text-green-300 flex-1">{success}</p>
            <button onClick={() => setSuccess(null)} className="text-green-400"><X className="w-5 h-5" /></button>
          </div>
        )}

        <div className="space-y-8">
          {/* Current Plan */}
          <div className="card !p-6">
            <h2 className="font-display text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#635bff]" />
              Abonnement actuel
            </h2>

            {subscription?.isActive ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl bg-[#635bff]/10 border border-[#635bff]/30">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#635bff] flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">Plan Pro</h3>
                      <p className="text-sm text-gray-400">Accès complet à toutes les fonctionnalités</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl font-bold text-white">29 €</p>
                    <p className="text-sm text-gray-400">par mois</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Prochain paiement</span>
                    </div>
                    <p className="font-semibold text-white">
                      {subscription.cancelAtPeriodEnd ? 'Aucun (annulé)' : formatDate(subscription.currentPeriodEnd)}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                      <CreditCard className="w-4 h-4" />
                      <span className="text-sm">Statut</span>
                    </div>
                    <p className="font-semibold text-white flex items-center gap-2">
                      {subscription.cancelAtPeriodEnd ? (
                        <><span className="w-2 h-2 rounded-full bg-amber-400" />Annulé (actif jusqu'au {formatDate(subscription.currentPeriodEnd)})</>
                      ) : (
                        <><span className="w-2 h-2 rounded-full bg-green-400" />Actif</>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={handleManageBilling}
                    disabled={isProcessing}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Receipt className="w-4 h-4" />
                    Gérer la facturation
                    <ExternalLink className="w-4 h-4" />
                  </button>

                  {!subscription.cancelAtPeriodEnd && (
                    <button 
                      onClick={handleCancelSubscription}
                      disabled={isProcessing}
                      className="btn-secondary text-red-400 border-red-400/30 hover:bg-red-500/10"
                    >
                      Annuler l'abonnement
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-gray-500" />
                </div>
                <h3 className="font-semibold text-white mb-2">Aucun abonnement actif</h3>
                <p className="text-gray-400 mb-6">Souscrivez au Plan Pro pour accéder à toutes les fonctionnalités</p>
                <Link href="/signup" className="btn-primary inline-flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Souscrire — 29 €/mois
                </Link>
              </div>
            )}
          </div>

          {/* Plan Features */}
          <div className="card !p-6">
            <h2 className="font-display text-lg font-semibold text-white mb-6">
              Ce qui est inclus dans le Plan Pro
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Connexion Stripe sécurisée (OAuth)',
                'Packs mensuels illimités',
                'Tous les formats (CSV, Excel, PDF)',
                'Historique des packs générés',
                'TVA française 20% par défaut',
                'Support par email',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#00d4aa]/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-[#00d4aa]" />
                  </div>
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Help */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-semibold text-white mb-2">Une question sur la facturation ?</h3>
            <p className="text-sm text-gray-400 mb-4">
              Contactez-nous par email et nous vous répondrons dans les 24h.
            </p>
            <a href="mailto:support@operium.store" className="text-[#635bff] hover:underline flex items-center gap-2">
              support@operium.store
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
