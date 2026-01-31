import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Compta Stripe | Vos exports Stripe prêts pour votre comptable',
  description: 'Générez automatiquement vos documents de pré-comptabilité Stripe : journal des encaissements, résumé TVA, frais Stripe. Pack mensuel en 1 clic. 29€/mois.',
  keywords: 'comptabilité stripe, export stripe, freelance comptabilité, TVA stripe, journal encaissements, pré-comptabilité',
  authors: [{ name: 'Operium' }],
  creator: 'Operium',
  publisher: 'Operium',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://compta-stripe.operium.store',
    siteName: 'Compta Stripe',
    title: 'Compta Stripe | Vos exports Stripe prêts pour votre comptable',
    description: 'Générez automatiquement vos documents de pré-comptabilité Stripe. Pack mensuel complet en 1 clic.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Compta Stripe - Pré-comptabilité automatisée',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compta Stripe | Exports Stripe automatisés',
    description: 'Pack mensuel de pré-comptabilité Stripe en 1 clic. Journal, TVA, frais. 29€/mois.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://compta-stripe.operium.store',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0a2540" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'Compta Stripe',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              offers: {
                '@type': 'Offer',
                price: '29',
                priceCurrency: 'EUR',
                priceValidUntil: '2026-12-31',
              },
              description: 'SaaS de pré-comptabilité pour freelances utilisant Stripe',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                ratingCount: '47',
              },
            }),
          }}
        />
      </head>
      <body className="bg-mesh noise grid-pattern min-h-screen">
        {children}
      </body>
    </html>
  )
}
