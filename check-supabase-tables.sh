#!/bin/bash

# 🗄️ Script de vérification et création des tables Supabase

echo "🗄️ Vérification des tables Supabase"
echo "===================================="

# Charger les variables d'environnement
source .env.local

# Vérifier que les variables sont définies
if [ -z "$NEXT_PUBLIC_SUPABASE_URL" ] || [ -z "$NEXT_PUBLIC_SUPABASE_ANON_KEY" ]; then
    echo "❌ Variables d'environnement Supabase manquantes"
    exit 1
fi

echo "✅ Variables d'environnement chargées"

# Test de connexion à la table products
echo ""
echo "🔍 Vérification de la table 'products'..."

products_response=$(curl -s -o /dev/null -w "%{http_code}" \
    -H "apikey: $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
    -H "Authorization: Bearer $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
    "$NEXT_PUBLIC_SUPABASE_URL/rest/v1/products?select=id&limit=1")

if [ "$products_response" = "200" ]; then
    echo "✅ Table 'products' existe"
    
    # Vérifier s'il y a des données
    products_count=$(curl -s \
        -H "apikey: $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
        -H "Authorization: Bearer $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
        "$NEXT_PUBLIC_SUPABASE_URL/rest/v1/products?select=id" | jq length 2>/dev/null || echo "0")
    
    if [ "$products_count" -gt 0 ]; then
        echo "✅ Table 'products' contient $products_count produit(s)"
    else
        echo "⚠️  Table 'products' vide - données de test nécessaires"
    fi
elif [ "$products_response" = "404" ]; then
    echo "❌ Table 'products' n'existe pas"
    echo "   Exécutez le script supabase-setup.sql dans Supabase"
else
    echo "❌ Erreur lors de la vérification de la table 'products' (HTTP $products_response)"
fi

# Test de connexion à la table testimonials
echo ""
echo "🔍 Vérification de la table 'testimonials'..."

testimonials_response=$(curl -s -o /dev/null -w "%{http_code}" \
    -H "apikey: $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
    -H "Authorization: Bearer $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
    "$NEXT_PUBLIC_SUPABASE_URL/rest/v1/testimonials?select=id&limit=1")

if [ "$testimonials_response" = "200" ]; then
    echo "✅ Table 'testimonials' existe"
    
    # Vérifier s'il y a des données
    testimonials_count=$(curl -s \
        -H "apikey: $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
        -H "Authorization: Bearer $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
        "$NEXT_PUBLIC_SUPABASE_URL/rest/v1/testimonials?select=id" | jq length 2>/dev/null || echo "0")
    
    if [ "$testimonials_count" -gt 0 ]; then
        echo "✅ Table 'testimonials' contient $testimonials_count témoignage(s)"
    else
        echo "⚠️  Table 'testimonials' vide - données de test nécessaires"
    fi
elif [ "$testimonials_response" = "404" ]; then
    echo "❌ Table 'testimonials' n'existe pas"
    echo "   Exécutez le script supabase-setup.sql dans Supabase"
else
    echo "❌ Erreur lors de la vérification de la table 'testimonials' (HTTP $testimonials_response)"
fi

echo ""
echo "📋 Instructions:"
echo "================"
echo "1. Si les tables n'existent pas:"
echo "   - Allez sur https://supabase.com/dashboard"
echo "   - Sélectionnez votre projet"
echo "   - SQL Editor > Copiez le contenu de supabase-setup.sql"
echo "   - Exécutez le script"
echo ""
echo "2. Si les tables sont vides:"
echo "   - SQL Editor > Copiez le contenu de insert-test-data.sql"
echo "   - Exécutez le script"
echo ""
echo "3. Redémarrez le serveur:"
echo "   npm run dev"

echo ""
echo "🎯 Vérification terminée !"
