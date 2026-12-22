# Compta Stripe

[Louis-HK/compta-stripe](https://github.com/Louis-HK/compta-stripe) produit des archives de pré-comptabilité à partir des transactions Stripe. Le service https://compta-stripe.operium.store utilise une variante du VPS avec Prisma 5 et des routes supplémentaires. Cette branche ne contient ni export FEC ni connexion SSO OPERIUM.

## Architecture

Next.js 14 et TypeScript organisent les pages et routes dans `src/app`. NextAuth contrôle la session. Les services `src/services/stripe-data` et `src/services/document-generator` récupèrent les transactions et génèrent le ZIP. PostgreSQL conserve les comptes et métadonnées des packs. Les fichiers sont stockés sous `STORAGE_PATH`.

| Interface | Fonction |
| --- | --- |
| `/api/stripe/connect`, `/api/stripe/callback` | Autorisation Stripe Connect |
| `/api/packs/generate`, `/api/packs/history`, `/api/packs/download` | Création et récupération des packs |
| `/api/stripe/portal`, `/api/stripe/webhook` | Abonnement et notifications |

## Configuration et développement

Utiliser Node.js, npm et PostgreSQL sur une machine isolée. Partir de `.env.example` et renseigner `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `NEXT_PUBLIC_APP_URL` et `STORAGE_PATH`. Configurer Stripe en mode test avec `STRIPE_CLIENT_ID`, `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET` et `STRIPE_PRICE_ID`.

**Point à résoudre avant déploiement** — Le verrou npm fixe Prisma et son client à la version 7.3.0. Le schéma conserve `url = env("DATABASE_URL")` dans le bloc datasource. Vérifier la compatibilité du schéma et du client avant toute initialisation. Aucune migration versionnée ne permet de reconstruire la base de production ici.

Dans une copie isolée, installer avec `npm ci`, puis contrôler `./node_modules/.bin/prisma validate`. Après validation et génération du client, utiliser `npm run dev`. Les scripts de production sont `npm run build` puis `npm start` sur le port 3006.

## Reprise

Conserver la version de service précédente, un export PostgreSQL et les fichiers des packs au même instant. Restaurer sur une cible isolée et comparer les identifiants de packs aux archives avant de rétablir les téléchargements. Ne pas rejouer les webhooks pour reconstruire les fichiers.

Propriétaire — OPERIUM © 2026.
