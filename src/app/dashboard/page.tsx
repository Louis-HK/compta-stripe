'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { 
  FileText, 
  Download, 
  Calendar,
  ChevronDown,
  LogOut,
  Settings,
  CreditCard,
  Check,
  Clock,
  FileSpreadsheet,
  Receipt,
  Calculator,
  Zap,
  RefreshCw,
  User,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  AlertCircle,
  Link as LinkIcon,
  X
} from 'lucide-react'
import Link from 'next/link'

interface PackData {
  id: string
  month: number
  year: number
  status: string
  transactionCount: number
  totalHT: number
  totalTVA: number
  totalTTC: number
  totalFees: number
  generatedAt: string | null
  downloadedAt: string | null
}

interface UserData {
  user: {
    id: string
    name: string
    email: string
  }
  subscription: {
    status: string
    currentPeriodEnd: string
    cancelAtPeriodEnd: boolean
    isActive: boolean
  } | null
  stripeAccount: {
    connected: boolean
    accountId?: string
    connectedAt?: string
    livemode?: boolean
  }
  stats: {
    totalPacks: number
    recentPacks: PackData[]
  }
}

const MONTHS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
]

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  }).format(amount)
}

export default function DashboardPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [userData, setUserData] = useState<UserData | null>(null)
  const [packs, setPacks] = useState<PackData[]>([])
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [isGenerating, setIsGenerating] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stripeConnected = searchParams.get('stripe_connected')
    const sessionId = searchParams.get('session_id')
    const errorParam = searchParams.get('error')
    
    if (stripeConnected === 'true') {
      setSuccess('Compte Stripe connecté avec succès !')
      window.history.replaceState({}, '', '/dashboard')
    }
    
    if (sessionId) {
      setSuccess('Paiement effectué avec succès ! Bienvenue sur Compta Stripe.')
      window.history.replaceState({}, '', '/dashboard')
    }
    
    if (errorParam) {
      setError(`Erreur: ${errorParam.replace(/_/g, ' ')}`)
      window.history.replaceState({}, '', '/dashboard')
    }
  }, [searchParams])

  useEffect(() => {
    fetchUserData()
    fetchPacks()
  }, [])

  const fetchUserData = async () => {
    try {
      const res = await fetch('/api/user')
      if (res.status === 401) {
        router.push('/login')
        return
      }
      if (res.ok) {
        const data = await res.json()
        setUserData(data)
      }
    } catch (err) {
      console.error('Error fetching user data:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchPacks = async () => {
    try {
      const res = await fetch('/api/packs/history?limit=10')
      if (res.ok) {
        const data = await res.json()
        setPacks(data.packs)
      }
    } catch (err) {
      console.error('Error fetching packs:', err)
    }
  }

  const handleConnectStripe = () => {
    window.location.href = '/api/stripe/connect'
  }

  const handleGenerate = async () => {
    setError(null)
    setSuccess(null)
    setIsGenerating(true)
    
    try {
      const res = await fetch('/api/packs/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          month: selectedMonth + 1,
          year: selectedYear,
        }),
      })
      
      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors de la génération')
      }
      
      setSuccess(`Pack ${MONTHS[selectedMonth]} ${selectedYear} généré avec succès !`)
      fetchPacks()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = (packId: string) => {
    window.open(`/api/packs/download?id=${packId}`, '_blank')
  }

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/signout', { method: 'POST' })
      router.push('/')
    } catch (err) {
      router.push('/')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-[#635bff] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Chargement...</p>
        </div>
      </div>
    )
  }

  const userName = userData?.user?.name || 'Utilisateur'
  const userEmail = userData?.user?.email || ''
  const isSubscribed = userData?.subscription?.isActive || false
  const isStripeConnected = userData?.stripeAccount?.connected || false
  const totalPacks = userData?.stats?.totalPacks || 0
  const canGenerate = isSubscribed && isStripeConnected

  return (
    <div className="min-h-screen">
      <header className="glass-dark border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#635bff] to-[#00d4ff] flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-white">Compta<span className="text-[#635bff]">Stripe</span></span>
          </Link>

          <div className="relative">
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#635bff] to-[#5851db] flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-white">{userName}</p>
                <p className="text-xs text-gray-400">{userEmail}</p>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
            </button>

            {showUserMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                <div className="absolute right-0 top-full mt-2 w-56 glass rounded-xl p-2 shadow-xl animate-scale-in z-50">
                  <div className="px-4 py-2 border-b border-white/10 mb-2">
                    <p className="text-sm font-medium text-white">{userName}</p>
                    <p className="text-xs text-gray-400">{userEmail}</p>
                  </div>
                  <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors" onClick={() => setShowUserMenu(false)}>
                    <Settings className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300">Paramètres</span>
                  </Link>
                  <Link href="/dashboard/billing" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors" onClick={() => setShowUserMenu(false)}>
                    <CreditCard className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300">Facturation</span>
                  </Link>
                  <hr className="my-2 border-white/10" />
                  <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-red-400">
                    <LogOut className="w-4 h-4" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-300 flex-1">{error}</p>
            <button onClick={() => setError(null)} className="text-red-400 hover:text-red-300"><X className="w-5 h-5" /></button>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center gap-3">
            <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
            <p className="text-green-300 flex-1">{success}</p>
            <button onClick={() => setSuccess(null)} className="text-green-400 hover:text-green-300"><X className="w-5 h-5" /></button>
          </div>
        )}

        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-white mb-2">Bonjour, {userName.split(' ')[0]} 👋</h1>
          <p className="text-gray-400">Générez vos documents de pré-comptabilité en quelques clics.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card !p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#635bff]/20 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-[#635bff]" />
              </div>
              {isStripeConnected ? (
                <span className="badge badge-success"><Check className="w-3 h-3" />Connecté</span>
              ) : (
                <span className="badge bg-amber-500/15 text-amber-400 border-amber-500/30">À connecter</span>
              )}
            </div>
            <h3 className="font-semibold text-white mb-1">Compte Stripe</h3>
            {isStripeConnected ? (
              <p className="text-sm text-gray-400">Accès lecture seule activé</p>
            ) : (
              <button onClick={handleConnectStripe} className="mt-2 text-sm text-[#635bff] hover:underline flex items-center gap-1">
                <LinkIcon className="w-3 h-3" />Connecter mon compte
              </button>
            )}
          </div>

          <div className="card !p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#00d4aa]/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#00d4aa]" />
              </div>
              {isSubscribed ? (
                <span className="badge badge-success"><Check className="w-3 h-3" />Actif</span>
              ) : (
                <span className="badge bg-red-500/15 text-red-400 border-red-500/30">Inactif</span>
              )}
            </div>
            <h3 className="font-semibold text-white mb-1">Abonnement Pro</h3>
            {isSubscribed ? (
              <p className="text-sm text-gray-400">29 €/mois • Renouv. le {userData?.subscription?.currentPeriodEnd ? formatDate(userData.subscription.currentPeriodEnd) : '-'}</p>
            ) : (
              <Link href="/signup" className="mt-2 text-sm text-[#00d4aa] hover:underline flex items-center gap-1">
                <Zap className="w-3 h-3" />Souscrire maintenant
              </Link>
            )}
          </div>

          <div className="card !p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#00d4ff]/20 flex items-center justify-center">
                <Download className="w-6 h-6 text-[#00d4ff]" />
              </div>
              <span className="text-2xl font-display font-bold text-white">{totalPacks}</span>
            </div>
            <h3 className="font-semibold text-white mb-1">Packs générés</h3>
            <p className="text-sm text-gray-400">Total depuis votre inscription</p>
          </div>
        </div>

        {!canGenerate && (
          <div className="mb-8 p-6 rounded-2xl bg-amber-500/10 border border-amber-500/30">
            <h3 className="font-semibold text-amber-300 mb-2 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />Configuration requise
            </h3>
            <p className="text-amber-200/80 mb-4">Pour générer vos packs de pré-comptabilité, vous devez :</p>
            <ul className="space-y-2">
              {!isSubscribed && (
                <li className="flex items-center gap-2 text-amber-200/80">
                  <X className="w-4 h-4 text-red-400" />
                  <span>Souscrire à l'abonnement Pro (29 €/mois)</span>
                  <Link href="/signup" className="text-[#635bff] hover:underline ml-2">→ Souscrire</Link>
                </li>
              )}
              {!isStripeConnected && (
                <li className="flex items-center gap-2 text-amber-200/80">
                  <X className="w-4 h-4 text-red-400" />
                  <span>Connecter votre compte Stripe</span>
                  <button onClick={handleConnectStripe} className="text-[#635bff] hover:underline ml-2">→ Connecter</button>
                </li>
              )}
            </ul>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="card !p-8">
            <h2 className="font-display text-xl font-bold text-white mb-6 flex items-center gap-3">
              <Calendar className="w-6 h-6 text-[#635bff]" />Générer un pack mensuel
            </h2>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-3">Sélectionnez le mois</label>
              
              <div className="flex items-center justify-center gap-4 mb-4">
                <button onClick={() => setSelectedYear(y => y - 1)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                </button>
                <span className="font-display font-bold text-xl text-white w-20 text-center">{selectedYear}</span>
                <button onClick={() => setSelectedYear(y => Math.min(y + 1, new Date().getFullYear()))} disabled={selectedYear >= new Date().getFullYear()} className="p-2 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {MONTHS.map((month, index) => {
                  const isDisabled = selectedYear === new Date().getFullYear() && index > new Date().getMonth()
                  return (
                    <button key={month} onClick={() => setSelectedMonth(index)} disabled={isDisabled} className={`p-3 rounded-xl text-sm font-medium transition-all ${selectedMonth === index ? 'bg-[#635bff] text-white shadow-lg shadow-[#635bff]/30' : 'bg-white/5 text-gray-300 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed'}`}>
                      {month.slice(0, 3)}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 mb-6">
              <p className="text-sm text-gray-400 mb-1">Période sélectionnée</p>
              <p className="font-display font-bold text-xl text-white">{MONTHS[selectedMonth]} {selectedYear}</p>
            </div>

            <button onClick={handleGenerate} disabled={isGenerating || !canGenerate} className="btn-primary w-full flex items-center justify-center gap-3 text-lg group disabled:opacity-50 disabled:cursor-not-allowed">
              {isGenerating ? (<><RefreshCw className="w-5 h-5 animate-spin" />Génération en cours...</>) : (<><Download className="w-5 h-5" />Générer mon pack mensuel</>)}
            </button>

            {!canGenerate && <p className="text-sm text-amber-400 text-center mt-3">Complétez la configuration ci-dessus pour générer des packs</p>}

            <div className="mt-6 p-4 rounded-xl bg-[#635bff]/10 border border-[#635bff]/20">
              <p className="text-sm text-gray-300 mb-3">Le pack contiendra :</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <FileSpreadsheet className="w-4 h-4 text-[#635bff]" /><span>Journal des encaissements</span><span className="ml-auto text-xs opacity-60">CSV, Excel, PDF</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Receipt className="w-4 h-4 text-[#00d4aa]" /><span>Résumé TVA mensuel</span><span className="ml-auto text-xs opacity-60">CSV, Excel, PDF</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calculator className="w-4 h-4 text-[#00d4ff]" /><span>Rapport frais Stripe</span><span className="ml-auto text-xs opacity-60">CSV, Excel, PDF</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card !p-8">
            <h2 className="font-display text-xl font-bold text-white mb-6 flex items-center gap-3">
              <Clock className="w-6 h-6 text-[#00d4aa]" />Historique des packs
            </h2>

            {packs.length > 0 ? (
              <div className="space-y-4">
                {packs.map((pack) => (
                  <div key={pack.id} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#635bff]/30 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-white">{MONTHS[pack.month - 1]} {pack.year}</h3>
                        {pack.generatedAt && <p className="text-xs text-gray-500">Généré le {formatDate(pack.generatedAt)}</p>}
                      </div>
                      {pack.status === 'ready' ? (
                        <span className="badge badge-success"><Check className="w-3 h-3" />Prêt</span>
                      ) : pack.status === 'generating' ? (
                        <span className="badge badge-stripe"><RefreshCw className="w-3 h-3 animate-spin" />En cours</span>
                      ) : (
                        <span className="badge bg-red-500/15 text-red-400 border-red-500/30">Erreur</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4 text-gray-400">
                        <span>{pack.transactionCount} transactions</span>
                        <span className="font-medium text-white">{formatCurrency(pack.totalTTC)}</span>
                      </div>
                      {pack.status === 'ready' && (
                        <button onClick={() => handleDownload(pack.id)} className="flex items-center gap-2 text-[#635bff] hover:underline">
                          <Download className="w-4 h-4" />Télécharger
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-gray-500" />
                </div>
                <p className="text-gray-400 mb-2">Aucun pack généré</p>
                <p className="text-sm text-gray-500">Sélectionnez un mois et générez votre premier pack.</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-white mb-1">Besoin d'aide ?</h3>
              <p className="text-sm text-gray-400">Consultez notre FAQ ou contactez-nous par email.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/#faq" className="btn-secondary !py-2 !px-4 text-sm">Voir la FAQ</Link>
              <a href="mailto:support@operium.store" className="btn-primary !py-2 !px-4 text-sm flex items-center gap-2">
                Contacter le support<ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">© 2026 Compta Stripe par Operium. Tous droits réservés.</p>
            <p className="text-xs text-gray-600 max-w-xl text-center md:text-right">Service de pré-comptabilité. Les documents générés sont préparatoires et doivent être validés par un professionnel comptable.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
