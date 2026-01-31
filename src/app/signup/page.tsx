'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { FileText, Mail, Lock, User, ArrowRight, Eye, EyeOff, Check, Shield, CreditCard, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function SignupPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    acceptTerms: false
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const canceled = searchParams.get('canceled')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.acceptTerms) return
    
    setError(null)
    setIsLoading(true)

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors de l\'inscription')
      }

      // Redirect to Stripe Checkout
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl
      } else {
        router.push('/dashboard')
      }
    } catch (err: any) {
      setError(err.message)
      setIsLoading(false)
    }
  }

  const features = [
    'Connexion Stripe sécurisée',
    'Packs mensuels illimités',
    'Formats CSV, Excel, PDF',
    'Historique complet',
  ]

  return (
    <main className="min-h-screen flex items-center justify-center p-6 py-12">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#635bff]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00d4ff]/15 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Info */}
        <div className="hidden lg:block">
          <Link href="/" className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#635bff] to-[#00d4ff] flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-2xl text-white">Compta<span className="text-[#635bff]">Stripe</span></span>
          </Link>

          <h1 className="font-display text-4xl font-bold text-white mb-4">
            Automatisez votre pré-comptabilité Stripe
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Rejoignez les freelances qui gagnent des heures chaque mois.
          </p>

          {/* Features */}
          <div className="space-y-4 mb-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00d4aa]/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-[#00d4aa]" />
                </div>
                <span className="text-gray-300">{feature}</span>
              </div>
            ))}
          </div>

          {/* Price */}
          <div className="glass rounded-2xl p-6 inline-block">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-display text-4xl font-bold text-white">29 €</span>
              <span className="text-gray-400">/mois</span>
            </div>
            <p className="text-sm text-gray-500">Sans engagement • Annulable à tout moment</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full max-w-md mx-auto lg:mx-0">
          {/* Mobile Logo */}
          <Link href="/" className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#635bff] to-[#00d4ff] flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-2xl text-white">Compta<span className="text-[#635bff]">Stripe</span></span>
          </Link>

          {/* Card */}
          <div className="glass rounded-3xl p-8">
            <div className="text-center mb-8 lg:text-left">
              <h2 className="font-display text-2xl font-bold text-white mb-2">
                Créer votre compte
              </h2>
              <p className="text-gray-400">
                Commencez à automatiser vos exports Stripe
              </p>
            </div>

            {canceled && (
              <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <p className="text-amber-300 text-sm">Paiement annulé. Vous pouvez réessayer.</p>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Nom complet
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    required
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#635bff] focus:ring-1 focus:ring-[#635bff] transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Adresse email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.com"
                    required
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#635bff] focus:ring-1 focus:ring-[#635bff] transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 8 caractères"
                    required
                    minLength={8}
                    className="w-full pl-12 pr-12 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#635bff] focus:ring-1 focus:ring-[#635bff] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  required
                  className="mt-1 w-5 h-5 rounded border-white/20 bg-white/5 text-[#635bff] focus:ring-[#635bff] focus:ring-offset-0 cursor-pointer"
                />
                <label htmlFor="acceptTerms" className="text-sm text-gray-400 cursor-pointer">
                  J'accepte les{' '}
                  <Link href="/cgv" className="text-[#635bff] hover:underline">CGV</Link>
                  {' '}et la{' '}
                  <Link href="/confidentialite" className="text-[#635bff] hover:underline">politique de confidentialité</Link>
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading || !formData.acceptTerms}
                className="btn-primary w-full flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    Continuer vers le paiement
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              {/* Security Note */}
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <Shield className="w-4 h-4" />
                <span>Paiement sécurisé via Stripe</span>
              </div>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-sm text-gray-500">ou</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* Login Link */}
            <p className="text-center text-gray-400">
              Déjà un compte ?{' '}
              <Link href="/login" className="text-[#635bff] font-medium hover:underline">
                Se connecter
              </Link>
            </p>
          </div>

          {/* Back to Home */}
          <p className="text-center mt-6">
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              ← Retour à l'accueil
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
