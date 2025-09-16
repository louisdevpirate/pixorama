# 🔧 Configuration des Webhooks Stripe

## 📋 Étapes pour configurer les webhooks Stripe

### 1. Accéder au Dashboard Stripe
1. Connectez-vous à votre compte Stripe : https://dashboard.stripe.com
2. Allez dans **Developers** > **Webhooks**

### 2. Créer un nouveau webhook
1. Cliquez sur **"Add endpoint"**
2. **URL du webhook** : `https://votre-domaine.com/api/webhooks/stripe`
   - Pour le développement local : `https://ngrok-url.ngrok.io/api/webhooks/stripe`
   - Pour la production : `https://votre-domaine.com/api/webhooks/stripe`

### 3. Sélectionner les événements
Sélectionnez ces événements spécifiques :
- ✅ `checkout.session.completed`
- ✅ `payment_intent.succeeded`
- ✅ `payment_intent.payment_failed`

### 4. Récupérer le secret du webhook
1. Une fois le webhook créé, cliquez dessus
2. Dans la section **"Signing secret"**, cliquez sur **"Reveal"**
3. Copiez le secret qui commence par `whsec_...`

### 5. Mettre à jour le fichier .env.local
Remplacez `whsec_your_webhook_secret_here` par votre vrai secret :

```bash
STRIPE_WEBHOOK_SECRET=whsec_51S86XoJHvuBcCBz2...votre_vrai_secret_ici
```

## 🧪 Test en développement local

### Option 1 : Utiliser Stripe CLI (Recommandé)
```bash
# Installer Stripe CLI
# macOS
brew install stripe/stripe-cli/stripe

# Se connecter à votre compte
stripe login

# Écouter les webhooks localement
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

### Option 2 : Utiliser ngrok
```bash
# Installer ngrok
npm install -g ngrok

# Exposer votre serveur local
ngrok http 3000

# Utiliser l'URL ngrok dans Stripe Dashboard
# Exemple : https://abc123.ngrok.io/api/webhooks/stripe
```

## 🔍 Vérification du fonctionnement

### 1. Tester un paiement
1. Allez sur votre site : http://localhost:3000
2. Ajoutez un produit au panier
3. Passez au checkout
4. Utilisez une carte de test Stripe :
   - **Numéro** : `4242 4242 4242 4242`
   - **Date** : n'importe quelle date future
   - **CVC** : n'importe quel code à 3 chiffres

### 2. Vérifier les logs
- Dans le terminal Stripe CLI, vous devriez voir les événements
- Dans votre console Next.js, vérifiez les logs des webhooks
- Dans le dashboard Stripe, vérifiez les tentatives de webhook

### 3. Vérifier la base de données
- Connectez-vous à Supabase
- Vérifiez que les commandes sont créées dans la table `orders`
- Vérifiez que le statut passe de `pending` à `paid`

## 🚨 Dépannage

### Problème : Webhook non reçu
- ✅ Vérifiez que l'URL est correcte
- ✅ Vérifiez que le serveur est accessible
- ✅ Vérifiez les logs Stripe pour les erreurs

### Problème : Signature invalide
- ✅ Vérifiez que `STRIPE_WEBHOOK_SECRET` est correct
- ✅ Vérifiez que le secret commence par `whsec_`

### Problème : Erreur 500
- ✅ Vérifiez les logs du serveur
- ✅ Vérifiez que Supabase est configuré
- ✅ Vérifiez que les tables existent

## 📱 Cartes de test Stripe

### Cartes qui fonctionnent
- `4242 4242 4242 4242` - Succès
- `4000 0000 0000 0002` - Déclinée
- `4000 0000 0000 9995` - Fonds insuffisants

### Codes CVC
- `123` - Succès
- `999` - Échec

## 🎯 Prochaines étapes

1. **Configurer les webhooks** avec votre secret
2. **Tester le processus complet** de paiement
3. **Configurer les emails** de confirmation
4. **Déployer en production** avec les vraies URLs

---

## ✅ Checklist de configuration

- [ ] Clés Stripe configurées dans `.env.local`
- [ ] Webhook créé dans Stripe Dashboard
- [ ] Événements sélectionnés (checkout.session.completed, etc.)
- [ ] Secret du webhook ajouté à `.env.local`
- [ ] Test de paiement réussi
- [ ] Vérification des commandes en base de données

**Votre système de paiement Stripe est maintenant configuré ! 🎉**
