'use client'

import { useState, useEffect } from 'react'
import { 
  FileText, 
  Download, 
  Shield, 
  Zap, 
  Check, 
  ArrowRight,
  FileSpreadsheet,
  Receipt,
  Calculator,
  Clock,
  ChevronDown,
  Menu,
  X,
  Star,
  CreditCard,
  Lock,
  RefreshCw,
  Euro,
  TrendingUp,
  Users,
  Building2,
  Mail
} from 'lucide-react'

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'glass-dark py-3' : 'py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#635bff] to-[#00d4ff] flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-white">Compta<span className="text-[#635bff]">Stripe</span></span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Fonctionnalités</a>
          <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Comment ça marche</a>
          <a href="#pricing" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Tarif</a>
          <a href="#faq" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">FAQ</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="/login" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
            Connexion
          </a>
          <a href="/signup" className="btn-primary text-sm !py-3 !px-6">
            Commencer
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-dark mt-3 mx-6 rounded-2xl p-6 animate-scale-in">
          <div className="flex flex-col gap-4">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors py-2">Fonctionnalités</a>
            <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors py-2">Comment ça marche</a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors py-2">Tarif</a>
            <a href="#faq" className="text-gray-300 hover:text-white transition-colors py-2">FAQ</a>
            <hr className="border-white/10" />
            <a href="/login" className="text-gray-300 hover:text-white transition-colors py-2">Connexion</a>
            <a href="/signup" className="btn-primary text-center">Commencer</a>
          </div>
        </div>
      )}
    </nav>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#635bff]/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00d4ff]/15 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00d4aa]/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="stagger-children">
            <div className="animate-slide-up opacity-0" style={{ animationFillMode: 'forwards' }}>
              <span className="badge badge-stripe mb-6">
                <Zap className="w-3 h-3" />
                Pour les freelances français
              </span>
            </div>

            <h1 className="animate-slide-up opacity-0 font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
              Vos exports Stripe
              <span className="block gradient-text">prêts pour votre comptable</span>
            </h1>

            <p className="animate-slide-up opacity-0 text-xl text-gray-400 mb-8 max-w-lg leading-relaxed" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
              Chaque mois, recevez un pack complet : journal des encaissements, résumé TVA, frais Stripe. 
              <span className="text-white font-medium"> Formats CSV, Excel, PDF. Zéro saisie manuelle.</span>
            </p>

            <div className="animate-slide-up opacity-0 flex flex-col sm:flex-row gap-4 mb-8" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
              <a href="/signup" className="btn-primary text-lg flex items-center justify-center gap-2 group">
                Commencer maintenant — 29 €/mois
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="animate-slide-up opacity-0 flex items-center gap-6 text-sm text-gray-400" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#00d4aa]" />
                Paiement sécurisé Stripe
              </span>
              <span className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-[#00d4aa]" />
                Annulable à tout moment
              </span>
            </div>
          </div>

          {/* Right - Document Preview */}
          <div className="relative animate-float">
            <div className="relative z-10">
              {/* Main Document Card */}
              <div className="doc-preview shadow-2xl animate-scale-in" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
                <div className="doc-header flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#635bff]/20 flex items-center justify-center">
                      <FileSpreadsheet className="w-4 h-4 text-[#635bff]" />
                    </div>
                    <div>
                      <p className="font-medium text-white text-sm">Journal des encaissements</p>
                      <p className="text-xs text-gray-400">Janvier 2026</p>
                    </div>
                  </div>
                  <span className="badge badge-success text-xs">
                    <Check className="w-3 h-3" />
                    Généré
                  </span>
                </div>
                <div className="p-4">
                  <table className="table-stripe w-full text-sm">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Réf.</th>
                        <th>HT</th>
                        <th>TVA</th>
                        <th>TTC</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono">
                      <tr>
                        <td className="text-gray-400">15/01</td>
                        <td className="text-[#635bff]">ch_3Qx...</td>
                        <td>1 250,00 €</td>
                        <td className="text-[#00d4aa]">250,00 €</td>
                        <td className="font-medium text-white">1 500,00 €</td>
                      </tr>
                      <tr>
                        <td className="text-gray-400">18/01</td>
                        <td className="text-[#635bff]">ch_4Ry...</td>
                        <td>833,33 €</td>
                        <td className="text-[#00d4aa]">166,67 €</td>
                        <td className="font-medium text-white">1 000,00 €</td>
                      </tr>
                      <tr>
                        <td className="text-gray-400">22/01</td>
                        <td className="text-[#635bff]">ch_5Sz...</td>
                        <td>2 083,33 €</td>
                        <td className="text-[#00d4aa]">416,67 €</td>
                        <td className="font-medium text-white">2 500,00 €</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Floating Badge - TVA */}
              <div className="absolute -right-4 top-1/4 glass rounded-xl p-4 shadow-xl animate-slide-up" style={{ animationDelay: '0.7s', animationFillMode: 'forwards' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#00d4aa]/20 flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-[#00d4aa]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">TVA collectée</p>
                    <p className="font-display font-bold text-white">833,34 €</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge - Formats */}
              <div className="absolute -left-4 bottom-1/4 glass rounded-xl p-4 shadow-xl animate-slide-up" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
                <div className="flex items-center gap-2">
                  <div className="px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs font-mono">.csv</div>
                  <div className="px-2 py-1 rounded bg-blue-500/20 text-blue-400 text-xs font-mono">.xlsx</div>
                  <div className="px-2 py-1 rounded bg-red-500/20 text-red-400 text-xs font-mono">.pdf</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-gray-500" />
      </div>
    </section>
  )
}

// Problem Section
function ProblemSection() {
  const problems = [
    {
      icon: Clock,
      title: 'Export manuel des transactions',
      description: 'Télécharger, copier, coller... chaque mois.'
    },
    {
      icon: Calculator,
      title: 'Calculs HT/TVA dans un tableur',
      description: 'Formules fragiles, erreurs fréquentes.'
    },
    {
      icon: FileText,
      title: 'Documents éparpillés',
      description: 'Formats incohérents, difficiles à transmettre.'
    }
  ]

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Vous perdez des heures chaque mois
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            À préparer vos documents Stripe pour votre comptable
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="card group cursor-default"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <problem.icon className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-3">
                {problem.title}
              </h3>
              <p className="text-gray-400">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Solution Section
function SolutionSection() {
  const documents = [
    {
      icon: FileSpreadsheet,
      title: 'Journal des encaissements',
      description: 'Date, référence, client, HT, TVA, TTC',
      color: 'from-[#635bff] to-[#5851db]'
    },
    {
      icon: Receipt,
      title: 'Résumé TVA mensuel',
      description: 'Total TVA collectée, HT, TTC',
      color: 'from-[#00d4aa] to-[#00b894]'
    },
    {
      icon: CreditCard,
      title: 'Rapport frais Stripe',
      description: 'Frais totaux, TVA sur frais, déductible',
      color: 'from-[#00d4ff] to-[#0099cc]'
    }
  ]

  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="badge badge-success mb-4">
            <Check className="w-3 h-3" />
            La solution
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Un pack mensuel prêt à transmettre
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Généré automatiquement depuis votre compte Stripe
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {documents.map((doc, index) => (
            <div 
              key={index}
              className="card text-center group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${doc.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <doc.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-3">
                {doc.title}
              </h3>
              <p className="text-gray-400 mb-6">
                {doc.description}
              </p>
              <div className="flex items-center justify-center gap-2">
                <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-mono">CSV</span>
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono">Excel</span>
                <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-mono">PDF</span>
              </div>
            </div>
          ))}
        </div>

        {/* ZIP Preview */}
        <div className="glass rounded-3xl p-8 max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#635bff]/20 flex items-center justify-center">
              <Download className="w-6 h-6 text-[#635bff]" />
            </div>
            <div>
              <p className="font-display font-semibold text-white">Pack mensuel téléchargeable</p>
              <p className="text-sm text-gray-400">Structure claire, prêt pour transmission</p>
            </div>
          </div>
          <div className="bg-[#0a2540] rounded-xl p-4 font-mono text-sm">
            <div className="text-[#00d4ff]">/2026-01/</div>
            <div className="ml-4 text-gray-400">├── journal-encaissements.csv</div>
            <div className="ml-4 text-gray-400">├── journal-encaissements.xlsx</div>
            <div className="ml-4 text-gray-400">├── journal-encaissements.pdf</div>
            <div className="ml-4 text-gray-400">├── resume-tva.csv</div>
            <div className="ml-4 text-gray-400">├── resume-tva.xlsx</div>
            <div className="ml-4 text-gray-400">├── resume-tva.pdf</div>
            <div className="ml-4 text-gray-400">├── frais-stripe.csv</div>
            <div className="ml-4 text-gray-400">├── frais-stripe.xlsx</div>
            <div className="ml-4 text-[#00d4aa]">└── frais-stripe.pdf</div>
          </div>
        </div>
      </div>
    </section>
  )
}

// How It Works Section
function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      icon: CreditCard,
      title: 'Connectez Stripe',
      description: 'OAuth sécurisé, lecture seule. Aucune modification sur votre compte.',
      color: 'from-[#635bff] to-[#5851db]'
    },
    {
      number: '02',
      icon: Clock,
      title: 'Sélectionnez le mois',
      description: 'Mois en cours ou mois passés. Interface simple.',
      color: 'from-[#00d4ff] to-[#0099cc]'
    },
    {
      number: '03',
      icon: Download,
      title: 'Téléchargez',
      description: 'Pack ZIP complet, prêt à transmettre à votre comptable.',
      color: 'from-[#00d4aa] to-[#00b894]'
    }
  ]

  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#635bff]/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="badge badge-stripe mb-4">
            <Zap className="w-3 h-3" />
            Simple
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            3 étapes. 5 minutes. C'est fait.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-[#635bff] via-[#00d4ff] to-[#00d4aa]" />

          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="card text-center relative z-10">
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-[#0a2540] border-2 border-[#635bff] flex items-center justify-center">
                  <span className="font-display font-bold text-[#635bff]">{step.number}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Pricing Section
function PricingSection() {
  const features = [
    'Connexion Stripe sécurisée (OAuth)',
    'Packs mensuels illimités',
    'Tous les formats (CSV, Excel, PDF)',
    'Historique des packs générés',
    'TVA française 20% par défaut',
    'Support par email',
  ]

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="badge badge-success mb-4">
            <Euro className="w-3 h-3" />
            Tarif unique
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Un seul plan. Pas de surprise.
          </h2>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="card !p-0 overflow-hidden border-[#635bff]/30 glow">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#635bff] to-[#5851db] p-8 text-center">
              <h3 className="font-display text-2xl font-bold text-white mb-2">Abonnement Pro</h3>
              <p className="text-white/80">Tout ce dont vous avez besoin</p>
            </div>

            {/* Price */}
            <div className="p-8 text-center border-b border-white/10">
              <div className="flex items-baseline justify-center gap-2">
                <span className="font-display text-6xl font-bold text-white">29</span>
                <span className="text-2xl text-white">€</span>
                <span className="text-gray-400">/mois</span>
              </div>
              <p className="text-gray-400 mt-2">HT • Facture disponible</p>
            </div>

            {/* Features */}
            <div className="p-8">
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#00d4aa]/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#00d4aa]" />
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a href="/signup" className="btn-primary w-full mt-8 text-lg flex items-center justify-center gap-2 group">
                S'abonner maintenant
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="flex items-center justify-center gap-4 mt-6 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Paiement Stripe
                </span>
                <span className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Sans engagement
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Trust Section
function TrustSection() {
  const trustPoints = [
    {
      icon: Shield,
      title: 'Données en lecture seule',
      description: 'Aucune modification possible sur votre Stripe'
    },
    {
      icon: Calculator,
      title: 'TVA française 20%',
      description: 'Calculs automatiques conformes'
    },
    {
      icon: Users,
      title: 'Documents préparatoires',
      description: 'À valider avec votre comptable'
    }
  ]

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
            Conçu pour les freelances français qui utilisent Stripe
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {trustPoints.map((point, index) => (
            <div key={index} className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-[#635bff]/10 flex items-center justify-center flex-shrink-0">
                <point.icon className="w-6 h-6 text-[#635bff]" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">{point.title}</h3>
                <p className="text-sm text-gray-400">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// FAQ Section
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "Compta Stripe remplace-t-il mon comptable ?",
      answer: "Non. Compta Stripe est un outil de pré-comptabilité qui prépare vos documents pour votre comptable. Les exports générés doivent être validés par un professionnel avant toute déclaration fiscale."
    },
    {
      question: "Mes données Stripe sont-elles en sécurité ?",
      answer: "Oui. La connexion se fait via OAuth Stripe avec accès en lecture seule. Nous ne pouvons pas modifier vos transactions ni effectuer de paiements. Vos données ne sont jamais stockées de manière permanente."
    },
    {
      question: "Puis-je annuler à tout moment ?",
      answer: "Oui, l'abonnement est sans engagement. Vous pouvez annuler depuis votre espace client et vous conservez l'accès jusqu'à la fin de la période payée."
    },
    {
      question: "Quels formats de fichiers sont générés ?",
      answer: "Chaque document est disponible en 3 formats : CSV (pour Excel/Google Sheets), XLSX (Excel natif), et PDF (pour archivage ou transmission directe)."
    },
    {
      question: "Est-ce que ça fonctionne avec PayPal ou d'autres moyens de paiement ?",
      answer: "Actuellement, Compta Stripe ne supporte que Stripe. L'intégration PayPal est prévue dans une version future."
    },
    {
      question: "Comment sont calculés la TVA et le HT ?",
      answer: "Par défaut, nous appliquons un taux de TVA de 20% (taux standard français). Le calcul est : HT = TTC / 1.20 et TVA = TTC - HT. Le support multi-taux arrivera prochainement."
    }
  ]

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="badge badge-stripe mb-4">
            <FileText className="w-3 h-3" />
            FAQ
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Questions fréquentes
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className={`card !p-0 overflow-hidden cursor-pointer transition-all ${
                openIndex === index ? 'border-[#635bff]/30' : ''
              }`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="p-6 flex items-center justify-between">
                <h3 className="font-semibold text-white pr-4">{faq.question}</h3>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${
                  openIndex === index ? 'rotate-180' : ''
                }`} />
              </div>
              {openIndex === index && (
                <div className="px-6 pb-6 pt-0">
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
function CTASection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="relative glass rounded-3xl p-12 md:p-16 text-center overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#635bff]/10 via-transparent to-[#00d4ff]/10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#635bff]/20 rounded-full blur-[120px]" />

          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Prêt à gagner du temps chaque mois ?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-xl mx-auto">
              Rejoignez les freelances qui ont automatisé leur pré-comptabilité Stripe.
            </p>
            <a href="/signup" className="btn-primary text-lg inline-flex items-center gap-2 group">
              Commencer maintenant — 29 €/mois
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="text-sm text-gray-500 mt-4">
              Sans engagement • Annulable à tout moment
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#635bff] to-[#00d4ff] flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">Compta<span className="text-[#635bff]">Stripe</span></span>
            </a>
            <p className="text-gray-400 max-w-sm mb-4">
              Service de pré-comptabilité pour freelances français utilisant Stripe. 
              Générez vos documents mensuels en 1 clic.
            </p>
            <p className="text-sm text-gray-500">
              Un service <a href="https://operium.store" target="_blank" rel="noopener noreferrer" className="text-[#635bff] hover:underline">Operium</a>
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Produit</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Fonctionnalités</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-white transition-colors">Tarif</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Légal</h4>
            <ul className="space-y-2">
              <li><a href="/mentions-legales" className="text-gray-400 hover:text-white transition-colors">Mentions légales</a></li>
              <li><a href="/confidentialite" className="text-gray-400 hover:text-white transition-colors">Confidentialité</a></li>
              <li><a href="/cgv" className="text-gray-400 hover:text-white transition-colors">CGV</a></li>
            </ul>
          </div>
        </div>

        {/* Legal Notice */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 mb-8">
          <p className="text-xs text-gray-400 text-center">
            <strong className="text-gray-300">Mention légale :</strong> Operium fournit un service de pré-comptabilité. 
            Les documents générés sont préparatoires et doivent être validés par un professionnel comptable avant toute déclaration.
          </p>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-sm text-gray-500">
            © 2026 Compta Stripe. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <a href="mailto:support@operium.store" className="text-gray-400 hover:text-white transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Main Page Component
export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <PricingSection />
      <TrustSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  )
}
