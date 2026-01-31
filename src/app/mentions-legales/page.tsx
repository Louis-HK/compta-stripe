import { FileText, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Mentions Légales | Compta Stripe',
  description: 'Mentions légales du service Compta Stripe - Pré-comptabilité automatisée pour freelances.',
}

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#635bff] to-[#00d4ff] flex items-center justify-center">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-white">Mentions Légales</h1>
            <p className="text-gray-400">Dernière mise à jour : Janvier 2026</p>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <div className="card !p-8 space-y-8">
            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">1. Éditeur du site</h2>
              <div className="text-gray-300 space-y-2">
                <p><strong>Raison sociale :</strong> OPERIUM</p>
                <p><strong>Forme juridique :</strong> [À compléter]</p>
                <p><strong>Siège social :</strong> [Adresse à compléter]</p>
                <p><strong>SIRET :</strong> [Numéro à compléter]</p>
                <p><strong>Numéro de TVA intracommunautaire :</strong> [À compléter]</p>
                <p><strong>Email :</strong> contact@operium.store</p>
                <p><strong>Directeur de la publication :</strong> [Nom à compléter]</p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">2. Hébergement</h2>
              <div className="text-gray-300 space-y-2">
                <p><strong>Hébergeur :</strong> [Nom de l'hébergeur]</p>
                <p><strong>Adresse :</strong> [Adresse de l'hébergeur]</p>
                <p><strong>Téléphone :</strong> [Téléphone de l'hébergeur]</p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">3. Nature du service</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Compta Stripe est un service de <strong>pré-comptabilité</strong> destiné aux freelances 
                  et indépendants français utilisant Stripe comme moyen d'encaissement.
                </p>
                <div className="p-4 rounded-xl bg-[#635bff]/10 border border-[#635bff]/20">
                  <p className="text-white font-medium mb-2">⚠️ Avertissement important</p>
                  <p className="text-sm">
                    Les documents générés par Compta Stripe sont des documents <strong>préparatoires</strong>. 
                    Ils ne constituent pas une comptabilité officielle et doivent être validés par un 
                    expert-comptable ou un professionnel du chiffre avant toute utilisation à des fins 
                    déclaratives ou fiscales.
                  </p>
                </div>
                <p>
                  Compta Stripe ne remplace en aucun cas les services d'un expert-comptable agréé et 
                  ne réalise aucune déclaration fiscale pour le compte de ses utilisateurs.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">4. Propriété intellectuelle</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  L'ensemble des éléments constituant le site compta-stripe.operium.store (textes, graphismes, 
                  logiciels, photographies, images, vidéos, sons, plans, noms, logos, marques, créations et 
                  œuvres protégeables diverses, bases de données, etc.) ainsi que le site lui-même, relèvent 
                  des législations françaises et internationales sur le droit d'auteur et la propriété intellectuelle.
                </p>
                <p>
                  Ces éléments sont la propriété exclusive d'OPERIUM. Toute reproduction, représentation, 
                  utilisation ou adaptation, sous quelque forme que ce soit, de tout ou partie de ces éléments, 
                  y compris les applications informatiques, sans l'accord préalable et écrit d'OPERIUM, est 
                  strictement interdite.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">5. Limitation de responsabilité</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  OPERIUM s'efforce d'assurer au mieux de ses possibilités l'exactitude et la mise à jour des 
                  informations diffusées sur ce site. Toutefois, OPERIUM ne peut garantir l'exactitude, la 
                  précision ou l'exhaustivité des informations mises à disposition sur ce site.
                </p>
                <p>
                  En conséquence, OPERIUM décline toute responsabilité :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Pour toute imprécision, inexactitude ou omission portant sur des informations disponibles sur le site</li>
                  <li>Pour tous dommages résultant d'une intrusion frauduleuse d'un tiers</li>
                  <li>Pour tous dommages, directs ou indirects, quelles qu'en soient les causes, origines, nature ou conséquences</li>
                  <li>Pour les erreurs de calcul ou d'interprétation des données fiscales</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">6. Données personnelles</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Les informations recueillies sur ce site font l'objet d'un traitement informatique destiné 
                  à la gestion des comptes utilisateurs et à la fourniture du service de pré-comptabilité.
                </p>
                <p>
                  Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un 
                  droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité 
                  de vos données personnelles.
                </p>
                <p>
                  Pour exercer ces droits, vous pouvez nous contacter à l'adresse : 
                  <a href="mailto:privacy@operium.store" className="text-[#635bff] hover:underline ml-1">
                    privacy@operium.store
                  </a>
                </p>
                <p>
                  Pour plus d'informations, consultez notre{' '}
                  <Link href="/confidentialite" className="text-[#635bff] hover:underline">
                    Politique de Confidentialité
                  </Link>.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">7. Cookies</h2>
              <div className="text-gray-300 space-y-4">
                <p>
                  Le site utilise des cookies techniques nécessaires à son bon fonctionnement. Ces cookies 
                  ne collectent aucune donnée personnelle à des fins publicitaires.
                </p>
                <p>
                  En naviguant sur ce site, vous acceptez l'utilisation de ces cookies conformément à notre 
                  politique de confidentialité.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">8. Droit applicable</h2>
              <div className="text-gray-300">
                <p>
                  Les présentes mentions légales sont régies par le droit français. Tout litige relatif à 
                  l'utilisation du site compta-stripe.operium.store sera soumis à la compétence exclusive 
                  des tribunaux français.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-white mb-4">9. Contact</h2>
              <div className="text-gray-300">
                <p>
                  Pour toute question concernant ces mentions légales, vous pouvez nous contacter :
                </p>
                <ul className="mt-4 space-y-2">
                  <li>Par email : <a href="mailto:contact@operium.store" className="text-[#635bff] hover:underline">contact@operium.store</a></li>
                  <li>Par courrier : [Adresse postale à compléter]</li>
                </ul>
              </div>
            </section>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center text-sm">
          <Link href="/confidentialite" className="text-gray-400 hover:text-white transition-colors">
            Politique de confidentialité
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
