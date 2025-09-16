# 🔧 Correction de la Clé API Supabase

## 🚨 Problème Identifié
La clé API Supabase dans votre `.env.local` semble être incorrecte ou tronquée, ce qui cause les erreurs :
```
Erreur lors de la récupération des produits phares: {
  message: 'Invalid API key',
  hint: 'Double check your Supabase `anon` or `service_role` API key.'
}
```

## ✅ Solution : Récupérer la Vraie Clé API

### 1. Accéder au Dashboard Supabase
1. Allez sur https://supabase.com/dashboard
2. Connectez-vous à votre compte
3. Sélectionnez votre projet **Pixorama**

### 2. Récupérer la Clé API
1. Dans le menu de gauche, cliquez sur **"Settings"** (Paramètres)
2. Cliquez sur **"API"**
3. Dans la section **"Project API keys"**, copiez la clé **"anon public"**

### 3. Mettre à Jour le Fichier .env.local
Remplacez la ligne dans votre `.env.local` :
```bash
# Ancienne clé (incorrecte)
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5cmd4Y2l1cXRmZGtxbG5hZmdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzQ4NzQ4NzQsImV4cCI6MjA1MDQ1MDg3NH0.4QZ8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K8K8

# Nouvelle clé (correcte - à remplacer par la vraie)
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5cmd4Y2l1cXRmZGtxbG5hZmdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzQ4NzQ4NzQsImV4cCI6MjA1MDQ1MDg3NH0.VOTRE_VRAIE_CLE_API_ICI
```

### 4. Insérer les Données de Test
Une fois la clé corrigée, exécutez le script SQL dans Supabase :

1. Allez dans **"SQL Editor"** dans Supabase
2. Copiez le contenu du fichier `insert-test-data.sql`
3. Exécutez le script pour insérer les données de test

### 5. Redémarrer le Serveur
```bash
# Arrêter le serveur (Ctrl+C)
# Puis relancer
npm run dev
```

## 🧪 Vérification

### Test Automatique
```bash
./test-pixorama.sh
```

### Test Manuel
1. Ouvrez http://localhost:3000
2. Vérifiez que les produits s'affichent sur la page d'accueil
3. Vérifiez que les témoignages s'affichent
4. Testez la navigation vers la boutique

## 📊 Données de Test Incluses

### Produits (6 produits)
- Pack Rainbow 100 (19.90€)
- Pack Monochrome 200 (29.90€)
- Kit Nature 500 (49.90€)
- Collection Gaming 1000 (89.90€)
- Pack Pastel 150 (24.90€)
- Kit Abstract 300 (39.90€)

### Témoignages (6 témoignages)
- Marie L. (5 étoiles)
- Thomas K. (5 étoiles)
- Sophie M. (5 étoiles)
- Alexandre R. (4 étoiles)
- Camille D. (5 étoiles)
- Julien P. (4 étoiles)

## 🎯 Résultat Attendu

Une fois corrigé, vous devriez voir :
- ✅ Page d'accueil avec produits phares
- ✅ Témoignages clients
- ✅ Boutique fonctionnelle
- ✅ Pages produits avec détails
- ✅ Panier opérationnel
- ✅ Authentification fonctionnelle

---

## 🚨 Si le Problème Persiste

1. **Vérifiez l'URL Supabase** : `https://qyrgxciuqtfdkqlnafgg.supabase.co`
2. **Vérifiez que les tables existent** dans Supabase
3. **Vérifiez les permissions** de la clé API
4. **Consultez les logs** du serveur pour plus de détails

**Une fois la clé corrigée, votre e-commerce sera entièrement fonctionnel !** 🚀
