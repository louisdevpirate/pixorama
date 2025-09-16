# Configuration Supabase pour Pixorama

## 🚀 Configuration de la base de données

### 1. Accéder à votre projet Supabase
- URL : https://qyrgxciuqtfdkqlnafgg.supabase.co
- Allez dans l'onglet "SQL Editor"

### 2. Exécuter le script de configuration
Copiez et exécutez le contenu du fichier `supabase-setup.sql` dans l'éditeur SQL de Supabase.

Ce script va créer :
- ✅ Table `products` - Stockage des produits
- ✅ Table `testimonials` - Témoignages clients  
- ✅ Table `orders` - Commandes
- ✅ Table `order_items` - Articles de commande
- ✅ Table `cart_items` - Panier utilisateur
- ✅ Index pour les performances
- ✅ Données d'exemple

### 3. Variables d'environnement configurées
Les variables suivantes sont déjà configurées dans `.env.local` :
```env
NEXT_PUBLIC_SUPABASE_URL=https://qyrgxciuqtfdkqlnafgg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4. Prochaines étapes
Une fois la base de données configurée, vous pourrez :
- Remplacer les données mock par de vraies requêtes Supabase
- Implémenter l'authentification utilisateur
- Ajouter la gestion du panier
- Intégrer Stripe pour les paiements

## 📊 Structure des tables

### Products
- `id` (UUID) - Identifiant unique
- `name` (VARCHAR) - Nom du produit
- `slug` (VARCHAR) - URL friendly
- `description` (TEXT) - Description
- `price` (DECIMAL) - Prix
- `images` (JSONB) - Images du produit
- `category` (VARCHAR) - Catégorie
- `collection` (VARCHAR) - Collection
- `pack_size` (INTEGER) - Nombre de stickers
- `colors` (JSONB) - Couleurs disponibles
- `in_stock` (BOOLEAN) - En stock
- `featured` (BOOLEAN) - Produit phare

### Orders
- `id` (UUID) - Identifiant unique
- `user_email` (VARCHAR) - Email du client
- `total_amount` (DECIMAL) - Montant total
- `status` (VARCHAR) - Statut de la commande
- `shipping_address` (JSONB) - Adresse de livraison

## 🔧 Commandes utiles

```bash
# Démarrer le serveur de développement
npm run dev

# Vérifier que Supabase fonctionne
curl http://localhost:3000
```

Le site est maintenant connecté à Supabase ! 🎉
