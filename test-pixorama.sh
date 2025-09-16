#!/bin/bash

# 🧪 Script de test pour Pixorama E-commerce

echo "🎉 Test du système Pixorama E-commerce"
echo "======================================"

# Vérifier que le serveur fonctionne
echo "📡 Vérification du serveur..."
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Serveur accessible sur http://localhost:3000"
else
    echo "❌ Serveur non accessible. Lancez 'npm run dev'"
    exit 1
fi

# Vérifier les variables d'environnement
echo ""
echo "🔧 Vérification des variables d'environnement..."
if [ -f ".env.local" ]; then
    echo "✅ Fichier .env.local trouvé"
    
    if grep -q "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test" .env.local; then
        echo "✅ Clé publique Stripe configurée"
    else
        echo "❌ Clé publique Stripe manquante"
    fi
    
    if grep -q "STRIPE_SECRET_KEY=sk_test" .env.local; then
        echo "✅ Clé secrète Stripe configurée"
    else
        echo "❌ Clé secrète Stripe manquante"
    fi
    
    if grep -q "NEXT_PUBLIC_SUPABASE_URL=https://" .env.local; then
        echo "✅ URL Supabase configurée"
    else
        echo "❌ URL Supabase manquante"
    fi
else
    echo "❌ Fichier .env.local manquant"
fi

# Vérifier les pages principales
echo ""
echo "🌐 Test des pages principales..."

pages=(
    "/"
    "/shop"
    "/about"
    "/faq"
    "/contact"
    "/auth/login"
    "/auth/register"
)

for page in "${pages[@]}"; do
    if curl -s "http://localhost:3000$page" > /dev/null; then
        echo "✅ Page $page accessible"
    else
        echo "❌ Page $page non accessible"
    fi
done

# Vérifier les API routes
echo ""
echo "🔌 Test des API routes..."

# Test de l'API products
if curl -s "http://localhost:3000/api/products" > /dev/null; then
    echo "✅ API /api/products accessible"
else
    echo "❌ API /api/products non accessible"
fi

# Test de l'API testimonials
if curl -s "http://localhost:3000/api/testimonials" > /dev/null; then
    echo "✅ API /api/testimonials accessible"
else
    echo "❌ API /api/testimonials non accessible"
fi

echo ""
echo "🎯 Instructions de test manuel :"
echo "================================"
echo "1. Ouvrez http://localhost:3000 dans votre navigateur"
echo "2. Naviguez vers la boutique (/shop)"
echo "3. Ajoutez un produit au panier"
echo "4. Allez au panier (/cart)"
echo "5. Passez au checkout (/checkout)"
echo "6. Utilisez une carte de test Stripe :"
echo "   - Numéro : 4242 4242 4242 4242"
echo "   - Date : n'importe quelle date future"
echo "   - CVC : 123"
echo "7. Vérifiez la page de succès (/order-success)"

echo ""
echo "🔧 Configuration des webhooks Stripe :"
echo "======================================"
echo "1. Allez sur https://dashboard.stripe.com/webhooks"
echo "2. Créez un nouveau webhook"
echo "3. URL : https://votre-domaine.com/api/webhooks/stripe"
echo "4. Événements : checkout.session.completed, payment_intent.succeeded"
echo "5. Copiez le secret et mettez-le dans .env.local"

echo ""
echo "📊 Vérification Supabase :"
echo "========================"
echo "1. Allez sur https://supabase.com/dashboard"
echo "2. Sélectionnez votre projet"
echo "3. Vérifiez les tables : products, testimonials, orders, order_items"
echo "4. Vérifiez que les données sont présentes"

echo ""
echo "🎉 Test terminé !"
echo "Si tout est vert ✅, votre e-commerce est prêt !"
