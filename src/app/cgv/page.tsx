import { FileText, ArrowLeft, Euro } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Conditions Générales de Vente | Compta Stripe',
  description: 'Conditions générales de vente du service Compta Stripe.',
}

export default function CGVPage() {
  return (
    <main className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#635bff] to-[#5851db] flex items-center justify-center">
            <Euro className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-white">Conditions Générales de Vente</h1>
            <p className="text-gray-400">Dernière mise à jour : Janvier 2026</p>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <div className="card !p-8 space-y-8">
            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 1 – Objet</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles 
                  entre OPERIUM, éditeur du service Compta Stripe, et tout utilisateur souscrivant à un 
                  abonnement au Service.
                </p>
                <p>
                  Le Service consiste en une solution de pré-comptabilité automatisée permettant aux 
                  freelances et indépendants français utilisant Stripe de générer des documents mensuels 
                  préparatoires (journal des encaissements, résumé TVA, rapport des frais Stripe).
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 2 – Acceptation des CGV</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  La souscription à un abonnement implique l'acceptation pleine et entière des présentes CGV. 
                  L'utilisateur reconnaît avoir pris connaissance des présentes CGV et les accepter avant 
                  tout paiement.
                </p>
                <p>
                  OPERIUM se réserve le droit de modifier les présentes CGV à tout moment. Les modifications 
                  seront notifiées aux utilisateurs par email et entreront en vigueur 30 jours après leur 
                  notification.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 3 – Description du Service</h2>
              <div className="text-gray-300 space-y-4">
                <h3 className="font-semibold text-white">3.1 Fonctionnalités incluses</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Connexion sécurisée à un compte Stripe (OAuth, lecture seule)</li>
                  <li>Génération de packs mensuels de documents de pré-comptabilité</li>
                  <li>Exports en formats CSV, Excel (.xlsx) et PDF</li>
                  <li>Historique des packs générés</li>
                  <li>Calculs automatiques HT/TVA/TTC (TVA 20% par défaut)</li>
                </ul>

                <h3 className="font-semibold text-white mt-4">3.2 Limitations du Service</h3>
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <p className="text-amber-300 font-medium mb-2">⚠️ Important</p>
                  <p className="text-sm">
                    Compta Stripe est un service de <strong>pré-comptabilité</strong>. Les documents générés 
                    sont préparatoires et doivent être validés par un expert-comptable ou un professionnel 
                    du chiffre avant toute utilisation à des fins déclaratives ou fiscales. Le Service ne 
                    remplace pas un expert-comptable et ne réalise aucune déclaration fiscale.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 4 – Tarifs et paiement</h2>
              <div className="text-gray-300 space-y-4">
                <h3 className="font-semibold text-white">4.1 Prix</h3>
                <p>
                  L'abonnement au Service est proposé au tarif de <strong>29 € HT par mois</strong>.
                </p>

                <h3 className="font-semibold text-white mt-4">4.2 Modalités de paiement</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Le paiement est effectué par carte bancaire via Stripe</li>
                  <li>L'abonnement est à tacite reconduction mensuelle</li>
                  <li>Le paiement est prélevé automatiquement chaque mois à la date anniversaire de souscription</li>
                  <li>Une facture est émise et envoyée par email après chaque paiement</li>
                </ul>

                <h3 className="font-semibold text-white mt-4">4.3 Modification des tarifs</h3>
                <p>
                  OPERIUM se réserve le droit de modifier ses tarifs. Toute modification sera notifiée 
                  30 jours avant son application. L'utilisateur pourra résilier son abonnement avant 
                  l'entrée en vigueur des nouveaux tarifs.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 5 – Accès au Service</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  L'accès au Service est conditionné au paiement préalable de l'abonnement. Aucun essai 
                  gratuit n'est proposé.
                </p>
                <p>
                  L'utilisateur doit disposer d'un compte Stripe actif et accepter de connecter ce compte 
                  au Service via OAuth (accès en lecture seule).
                </p>
                <p>
                  OPERIUM s'engage à mettre tout en œuvre pour assurer la disponibilité du Service 24h/24, 
                  7j/7, hors périodes de maintenance programmées ou cas de force majeure.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 6 – Obligations de l'utilisateur</h2>
              <div className="text-gray-300 space-y-4">
                <p>L'utilisateur s'engage à :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Fournir des informations exactes lors de son inscription</li>
                  <li>Maintenir la confidentialité de ses identifiants de connexion</li>
                  <li>Utiliser le Service conformément à son objet</li>
                  <li>Ne pas tenter de contourner les mesures de sécurité du Service</li>
                  <li>Vérifier les documents générés avec un professionnel comptable</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 7 – Résiliation</h2>
              <div className="text-gray-300 space-y-4">
                <h3 className="font-semibold text-white">7.1 Résiliation par l'utilisateur</h3>
                <p>
                  L'utilisateur peut résilier son abonnement à tout moment depuis son espace utilisateur 
                  ou par email à support@operium.store. La résiliation prend effet à la fin de la période 
                  d'abonnement en cours. Aucun remboursement au prorata n'est effectué.
                </p>

                <h3 className="font-semibold text-white mt-4">7.2 Résiliation par OPERIUM</h3>
                <p>
                  OPERIUM se réserve le droit de résilier l'abonnement d'un utilisateur en cas de :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Non-paiement de l'abonnement après relance</li>
                  <li>Violation des présentes CGV</li>
                  <li>Utilisation frauduleuse du Service</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 8 – Responsabilité</h2>
              <div className="text-gray-300 space-y-4">
                <h3 className="font-semibold text-white">8.1 Limitation de responsabilité</h3>
                <p>
                  OPERIUM ne saurait être tenu responsable :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Des erreurs ou inexactitudes dans les données Stripe de l'utilisateur</li>
                  <li>Des décisions prises par l'utilisateur sur la base des documents générés</li>
                  <li>Des conséquences fiscales ou comptables résultant de l'utilisation du Service</li>
                  <li>Des interruptions du Service dues à des tiers (Stripe, hébergeur, etc.)</li>
                  <li>Des dommages indirects ou immatériels</li>
                </ul>

                <h3 className="font-semibold text-white mt-4">8.2 Documents préparatoires</h3>
                <div className="p-4 rounded-xl bg-[#635bff]/10 border border-[#635bff]/20">
                  <p className="text-sm">
                    Les documents générés par le Service sont des documents <strong>préparatoires</strong> 
                    destinés à faciliter le travail de l'utilisateur et de son expert-comptable. Ils ne 
                    constituent en aucun cas une comptabilité officielle et l'utilisateur reste seul 
                    responsable de la validation de ces documents avant toute utilisation fiscale ou légale.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 9 – Propriété intellectuelle</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Le Service, son code source, son design et ses contenus sont la propriété exclusive 
                  d'OPERIUM et sont protégés par le droit de la propriété intellectuelle.
                </p>
                <p>
                  L'utilisateur conserve la propriété des documents générés à partir de ses propres données.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 10 – Données personnelles</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Le traitement des données personnelles est régi par notre{' '}
                  <Link href="/confidentialite" className="text-[#635bff] hover:underline">
                    Politique de Confidentialité
                  </Link>
                  , qui fait partie intégrante des présentes CGV.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 11 – Droit de rétractation</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Conformément à l'article L221-28 du Code de la consommation, le droit de rétractation 
                  ne peut être exercé pour les contrats de fourniture de contenu numérique non fourni sur 
                  un support matériel dont l'exécution a commencé avec l'accord du consommateur.
                </p>
                <p>
                  En souscrivant au Service et en acceptant les présentes CGV, l'utilisateur reconnaît 
                  expressément renoncer à son droit de rétractation dès le premier accès au Service.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 12 – Droit applicable et litiges</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Les présentes CGV sont soumises au droit français.
                </p>
                <p>
                  En cas de litige, les parties s'efforceront de trouver une solution amiable. À défaut, 
                  le litige sera porté devant les tribunaux compétents du ressort du siège social d'OPERIUM.
                </p>
                <p>
                  Conformément aux dispositions du Code de la consommation concernant le règlement amiable 
                  des litiges, l'utilisateur a le droit de recourir gratuitement au service de médiation 
                  de la consommation.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">Article 13 – Contact</h2>
              <div className="text-gray-300">
                <p>
                  Pour toute question relative aux présentes CGV :
                </p>
                <ul className="mt-4 space-y-2">
                  <li>Email : <a href="mailto:support@operium.store" className="text-[#635bff] hover:underline">support@operium.store</a></li>
                  <li>Adresse : [Adresse postale à compléter]</li>
                </ul>
              </div>
            </section>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center text-sm">
          <Link href="/mentions-legales" className="text-gray-400 hover:text-white transition-colors">
            Mentions légales
          </Link>
          <span className="text-gray-600">•</span>
          <Link href="/confidentialite" className="text-gray-400 hover:text-white transition-colors">
            Politique de confidentialité
          </Link>
          <span className="text-gray-600">•</span>
          <Link href="/" className="text-gray-400 hover:text-white transition-colors">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </main>
  )
}
