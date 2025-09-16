# 🚨 Correction Requise : Clé API Supabase

## ❌ Problème Identifié
Votre clé API Supabase est **invalide**, ce qui cause les erreurs :
- `Invalid API key` lors des requêtes
- Pages qui ne se chargent pas correctement
- Données non récupérées depuis la base

## ✅ Solution Simple

### 1. Récupérer la Vraie Clé API
1. **Allez sur** https://supabase.com/dashboard
2. **Connectez-vous** à votre compte
3. **Sélectionnez** votre projet Pixorama
4. **Cliquez** sur "Settings" (Paramètres) dans le menu de gauche
5. **Cliquez** sur "API"
6. **Copiez** la clé **"anon public"** (pas la service_role)

### 2. Mettre à Jour .env.local
Remplacez cette ligne dans votre fichier `.env.local` :
```bash
NEXT_PUBLIC_SUPABASE_ANON_KEY=VOTRE_VRAIE_CLE_API_ICI
```

### 3. Insérer les Données de Test
1. **Allez** dans "SQL Editor" dans Supabase
2. **Copiez** le contenu du fichier `insert-test-data.sql`
3. **Exécutez** le script pour créer les données de test

### 4. Redémarrer le Serveur
```bash
# Arrêter le serveur (Ctrl+C)
npm run dev
```

## 🧪 Vérification

### Test Automatique
```bash
./test-supabase-connection.sh
```

### Test Manuel
1. Ouvrez http://localhost:3000
2. Vérifiez que les produits s'affichent
3. Vérifiez que les témoignages s'affichent
4. Testez la navigation

## 📊 Données de Test Disponibles

### Produits (6 produits)
- Pack Rainbow 100 (19.90€) - Produit phare
- Pack Monochrome 200 (29.90€) - Produit phare  
- Kit Nature 500 (49.90€) - Produit phare
- Collection Gaming 1000 (89.90€) - Produit phare
- Pack Pastel 150 (24.90€)
- Kit Abstract 300 (39.90€)

### Témoignages (6 témoignages)
- Marie L. (5 étoiles) - "J'adore mes stickers Pixorama !"
- Thomas K. (5 étoiles) - "Parfait pour mes enfants"
- Sophie M. (5 étoiles) - "Service client au top !"
- Alexandre R. (4 étoiles) - "Bien pensé avec un bon rapport qualité-prix"
- Camille D. (5 étoiles) - "Idéal pour personnaliser un espace de travail"
- Julien P. (4 étoiles) - "Livraison rapide et emballage soigné"

## 🎯 Résultat Attendu

Une fois corrigé, vous aurez :
- ✅ **Page d'accueil** avec produits phares et témoignages
- ✅ **Boutique** fonctionnelle avec tous les produits
- ✅ **Pages produits** avec détails complets
- ✅ **Panier** opérationnel
- ✅ **Authentification** fonctionnelle
- ✅ **Paiements Stripe** prêts

## 🚀 Prochaines Étapes

1. **Corriger la clé API** Supabase
2. **Insérer les données** de test
3. **Tester le système** complet
4. **Configurer les webhooks** Stripe
5. **Déployer en production**

---

## 💡 Note Importante

Ces erreurs sont **normales** car :
- La clé API est incorrecte
- Aucune donnée n'est présente en base
- Le système est conçu pour fonctionner avec de vraies données

**Une fois la clé corrigée et les données insérées, tout fonctionnera parfaitement !** ✨
