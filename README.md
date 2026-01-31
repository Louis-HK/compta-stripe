# Compta Stripe

SaaS de pré-comptabilité pour freelances français utilisant Stripe.

## 🎯 Objectif

Générer automatiquement des packs mensuels de documents préparatoires :
- Journal des encaissements
- Résumé TVA mensuel
- Rapport des frais Stripe

Formats : CSV, Excel (.xlsx), PDF

## 💰 Business Model

- Prix : 29 €/mois HT
- Pas de freemium
- Pas d'essai gratuit
- Cible : Freelances français utilisant Stripe

## 🛠 Stack Technique

- **Frontend** : Next.js 14, React 18, TypeScript, Tailwind CSS
- **Auth** : NextAuth.js (credentials provider)
- **Base de données** : PostgreSQL + Prisma ORM
- **Paiement** : Stripe Checkout + Webhooks
- **Connexion Stripe** : OAuth Connect (lecture seule)
- **Documents** : ExcelJS, PDFKit, Archiver

## 📁 Structure du projet

```
compta-stripe/
├── prisma/
│   └── schema.prisma          # Schéma base de données
├── src/
│   ├── app/
│   │   ├── page.tsx           # Landing page
│   │   ├── layout.tsx         # Layout principal
│   │   ├── globals.css        # Styles globaux
│   │   ├── login/             # Page connexion
│   │   ├── signup/            # Page inscription
│   │   ├── dashboard/         # Dashboard utilisateur
│   │   │   ├── settings/      # Paramètres compte
│   │   │   └── billing/       # Facturation
│   │   ├── mentions-legales/  
│   │   ├── confidentialite/   
│   │   ├── cgv/               
│   │   └── api/
│   │       ├── auth/          # NextAuth + signup
│   │       ├── stripe/        # Connect, webhook, portal
│   │       ├── packs/         # Generate, download, history
│   │       └── user/          # Profile, password
│   ├── lib/
│   │   ├── prisma.ts          # Client Prisma
│   │   ├── stripe.ts          # Client Stripe
│   │   └── auth.ts            # Config NextAuth
│   └── services/
│       ├── stripe-data.ts     # Fetch transactions Stripe
│       └── document-generator.ts # Génération CSV/Excel/PDF
├── storage/
│   └── packs/                 # Stockage des ZIP générés
├── .env.example
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── package.json
```

## 🚀 Installation

### 1. Cloner le projet

```bash
git clone https://github.com/Louis-HK/compta-stripe.git
cd compta-stripe
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

```bash
cp .env.example .env
```

Remplir le fichier `.env` :

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/compta_stripe"

# NextAuth
NEXTAUTH_URL="https://compta-stripe.operium.store"
NEXTAUTH_SECRET="générer-avec-openssl-rand-base64-32"

# Stripe
STRIPE_SECRET_KEY="sk_live_xxx"
STRIPE_PUBLISHABLE_KEY="pk_live_xxx"
STRIPE_WEBHOOK_SECRET="whsec_xxx"
STRIPE_PRICE_ID="price_xxx"
STRIPE_CLIENT_ID="ca_xxx"

# App
NEXT_PUBLIC_APP_URL="https://compta-stripe.operium.store"
```

### 4. Initialiser la base de données

```bash
npx prisma generate
npx prisma db push
```

### 5. Lancer en développement

```bash
npm run dev
```

### 6. Build production

```bash
npm run build
npm start
```

## 🌐 Déploiement sur VPS

### Configuration PM2

```bash
# Build
npm run build

# Lancer avec PM2
pm2 start npm --name "compta-stripe" -- start
pm2 save
pm2 startup
```

### Configuration Nginx

```nginx
server {
    listen 80;
    server_name compta-stripe.operium.store;

    location / {
        proxy_pass http://localhost:3006;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### SSL avec Certbot

```bash
sudo certbot --nginx -d compta-stripe.operium.store
```

## 🔧 Configuration Stripe

### 1. Créer un produit et un prix

Dans le dashboard Stripe :
1. Produits → Ajouter un produit
2. Nom : "Compta Stripe - Abonnement Pro"
3. Prix : 29 € / mois (récurrent)
4. Copier le `price_id` dans `.env`

### 2. Configurer Stripe Connect

1. Settings → Connect settings
2. Activer OAuth
3. Ajouter l'URL de callback : `https://compta-stripe.operium.store/api/stripe/callback`
4. Copier le `client_id` dans `.env`

### 3. Configurer le Webhook

1. Developers → Webhooks → Add endpoint
2. URL : `https://compta-stripe.operium.store/api/stripe/webhook`
3. Événements à écouter :
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
   - `checkout.session.completed`
4. Copier le `webhook_secret` dans `.env`

### 4. Configurer le Customer Portal

1. Settings → Billing → Customer portal
2. Activer les options souhaitées (annulation, mise à jour carte, etc.)

## 📊 Base de données

### Modèles principaux

- **User** : Utilisateurs (email, password hashé)
- **Subscription** : Abonnements Stripe
- **StripeAccount** : Connexions OAuth Stripe des utilisateurs
- **Pack** : Packs mensuels générés
- **Transaction** : Transactions importées de Stripe

### Commandes Prisma utiles

```bash
# Voir le schéma
npx prisma studio

# Migrer la DB
npx prisma db push

# Générer le client
npx prisma generate

# Reset complet (⚠️ supprime les données)
npx prisma db push --force-reset
```

## ⚠️ Mentions légales

> Operium fournit un service de pré-comptabilité. Les documents générés sont préparatoires et doivent être validés par un professionnel comptable avant toute déclaration.

## 📄 License

Propriétaire - OPERIUM © 2026

---

## 🆘 Support

- Email : support@operium.store
- Documentation : https://docs.operium.store
