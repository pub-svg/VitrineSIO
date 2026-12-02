# NEXORA — boutique e-commerce smartphones

## Lancer en local
Prérequis : Node.js 20+.

```bash
npm install
cp .env.example .env
# renseignez STRIPE_SECRET_KEY et APP_URL dans .env
npm run dev
```

Dans un second terminal :
```bash
npm run server
```
Ouvrir http://localhost:5173.

## Paiement Stripe
- Créez une clé API de test dans https://dashboard.stripe.com/test/apikeys.
- Placez-la dans `STRIPE_SECRET_KEY` du fichier `.env`.
- L'API Express crée une session Stripe Checkout côté serveur. La clé secrète n'est jamais exposée au navigateur.
- Utilisez les cartes de test Stripe en mode test avant de passer en production.
- Déployez le frontend et l'API sur un hébergeur prenant en charge Node.js, puis définissez `APP_URL` et `PORT`.
- Pour un déploiement séparé frontend/API, adaptez l'URL de l'API dans `src/main.jsx` (actuellement localhost:4242).

## À finaliser avant ouverture commerciale
Le catalogue, prix et scores affichés sont des données de démonstration : les vérifier et les remplacer par votre stock réel. Les images externes sont des photos illustratives hébergées par Unsplash, pas nécessairement les photos exactes de chaque référence. Ajouter un vrai inventaire, synchronisation des stocks, comptes clients avec authentification, e-mails transactionnels, suivi transporteur, pages légales/CGV, TVA, politique de retour et webhook Stripe pour confirmer les paiements côté serveur. Le formulaire de contact et le compte sont des interfaces prêtes à raccorder mais ne stockent pas encore de données.
