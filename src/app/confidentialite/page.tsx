import { Shield, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Politique de Confidentialité | Compta Stripe',
  description: 'Politique de confidentialité et protection des données personnelles de Compta Stripe.',
}

export default function ConfidentialitePage() {
  return (
    <main className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00d4aa] to-[#00b894] flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-white">Politique de Confidentialité</h1>
            <p className="text-gray-400">Dernière mise à jour : Janvier 2026</p>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <div className="card !p-8 space-y-8">
            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">1. Introduction</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  OPERIUM (ci-après "nous", "notre" ou "nos") s'engage à protéger la vie privée des 
                  utilisateurs de son service Compta Stripe (ci-après "le Service").
                </p>
                <p>
                  Cette politique de confidentialité explique comment nous collectons, utilisons, stockons 
                  et protégeons vos données personnelles lorsque vous utilisez notre Service.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">2. Données collectées</h2>
              <div className="text-gray-300 space-y-4">
                <p>Nous collectons les types de données suivants :</p>
                
                <h3 className="font-semibold text-white mt-4">2.1 Données d'identification</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Mot de passe (chiffré)</li>
                </ul>

                <h3 className="font-semibold text-white mt-4">2.2 Données Stripe</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Identifiant de compte Stripe</li>
                  <li>Transactions (paiements, remboursements)</li>
                  <li>Frais Stripe</li>
                  <li>Informations des clients (nom, email) si disponibles dans Stripe</li>
                </ul>

                <h3 className="font-semibold text-white mt-4">2.3 Données techniques</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Adresse IP</li>
                  <li>Type de navigateur</li>
                  <li>Données de connexion</li>
                  <li>Cookies techniques</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">3. Utilisation des données</h2>
              <div className="text-gray-300 space-y-4">
                <p>Vos données sont utilisées pour :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Créer et gérer votre compte utilisateur</li>
                  <li>Générer vos documents de pré-comptabilité mensuels</li>
                  <li>Traiter vos paiements d'abonnement</li>
                  <li>Vous envoyer des communications relatives au Service (factures, notifications)</li>
                  <li>Améliorer notre Service et votre expérience utilisateur</li>
                  <li>Respecter nos obligations légales</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">4. Base légale du traitement</h2>
              <div className="text-gray-300 space-y-4">
                <p>Le traitement de vos données repose sur les bases légales suivantes :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Exécution du contrat :</strong> pour fournir le Service auquel vous avez souscrit</li>
                  <li><strong>Consentement :</strong> pour l'accès à vos données Stripe via OAuth</li>
                  <li><strong>Intérêt légitime :</strong> pour améliorer notre Service</li>
                  <li><strong>Obligation légale :</strong> pour respecter nos obligations comptables et fiscales</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">5. Accès aux données Stripe</h2>
              <div className="text-gray-300 space-y-4">
                <div className="p-4 rounded-xl bg-[#635bff]/10 border border-[#635bff]/20">
                  <p className="text-white font-medium mb-2">🔒 Accès en lecture seule</p>
                  <p className="text-sm">
                    Notre connexion à Stripe utilise OAuth avec des permissions <strong>en lecture seule</strong>. 
                    Nous ne pouvons pas modifier vos transactions, effectuer des paiements ou accéder à vos 
                    informations bancaires.
                  </p>
                </div>
                <p>
                  Vous pouvez révoquer l'accès à votre compte Stripe à tout moment depuis les paramètres 
                  de votre compte Stripe ou depuis votre espace utilisateur Compta Stripe.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">6. Conservation des données</h2>
              <div className="text-gray-300 space-y-4">
                <p>Nous conservons vos données selon les durées suivantes :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Données de compte :</strong> pendant la durée de votre abonnement + 3 ans</li>
                  <li><strong>Documents générés :</strong> 10 ans (obligation comptable)</li>
                  <li><strong>Données Stripe :</strong> non stockées de façon permanente, récupérées à la demande</li>
                  <li><strong>Logs techniques :</strong> 12 mois</li>
                </ul>
                <p>
                  Vous pouvez demander la suppression de vos données à tout moment (voir section 7).
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">7. Vos droits</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Conformément au RGPD, vous disposez des droits suivants :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Droit d'accès :</strong> obtenir une copie de vos données personnelles</li>
                  <li><strong>Droit de rectification :</strong> corriger des données inexactes</li>
                  <li><strong>Droit à l'effacement :</strong> demander la suppression de vos données</li>
                  <li><strong>Droit à la limitation :</strong> restreindre le traitement de vos données</li>
                  <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
                  <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
                  <li><strong>Droit de retrait du consentement :</strong> retirer votre consentement à tout moment</li>
                </ul>
                <p>
                  Pour exercer ces droits, contactez-nous à :{' '}
                  <a href="mailto:privacy@operium.store" className="text-[#635bff] hover:underline">
                    privacy@operium.store
                  </a>
                </p>
                <p>
                  Vous avez également le droit de déposer une plainte auprès de la CNIL 
                  (Commission Nationale de l'Informatique et des Libertés).
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">8. Sécurité des données</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Chiffrement SSL/TLS pour toutes les communications</li>
                  <li>Stockage chiffré des mots de passe (bcrypt)</li>
                  <li>Authentification OAuth sécurisée avec Stripe</li>
                  <li>Accès restreint aux données (principe du moindre privilège)</li>
                  <li>Surveillance et journalisation des accès</li>
                  <li>Sauvegardes régulières et chiffrées</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">9. Partage des données</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Vos données ne sont jamais vendues à des tiers. Elles peuvent être partagées avec :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Stripe :</strong> pour la gestion des paiements et l'accès à vos transactions</li>
                  <li><strong>Hébergeur :</strong> pour le stockage sécurisé des données</li>
                  <li><strong>Autorités compétentes :</strong> si requis par la loi</li>
                </ul>
                <p>
                  Tous nos prestataires sont soumis à des accords de confidentialité et respectent le RGPD.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">10. Cookies</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Notre site utilise uniquement des cookies techniques nécessaires au bon fonctionnement 
                  du Service :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Cookie de session (authentification)</li>
                  <li>Cookie de préférences utilisateur</li>
                </ul>
                <p>
                  Nous n'utilisons pas de cookies publicitaires ou de tracking tiers.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">11. Modifications</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Nous pouvons mettre à jour cette politique de confidentialité. En cas de modification 
                  substantielle, nous vous en informerons par email ou via une notification dans le Service.
                </p>
                <p>
                  Nous vous encourageons à consulter régulièrement cette page pour rester informé de nos 
                  pratiques en matière de protection des données.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">12. Contact</h2>
              <div className="text-gray-300">
                <p>
                  Pour toute question concernant cette politique ou vos données personnelles :
                </p>
                <ul className="mt-4 space-y-2">
                  <li>Email : <a href="mailto:privacy@operium.store" className="text-[#635bff] hover:underline">privacy@operium.store</a></li>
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
          <Link href="/cgv" className="text-gray-400 hover:text-white transition-colors">
            Conditions générales de vente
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
