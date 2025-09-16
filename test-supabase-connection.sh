#!/bin/bash

# 🧪 Script de test de connexion Supabase

echo "🔍 Test de connexion Supabase"
echo "============================="

# Vérifier que le fichier .env.local existe
if [ ! -f ".env.local" ]; then
    echo "❌ Fichier .env.local manquant"
    exit 1
fi

echo "✅ Fichier .env.local trouvé"

# Vérifier les variables d'environnement
echo ""
echo "🔧 Vérification des variables d'environnement..."

# Charger les variables d'environnement
source .env.local

if [ -z "$NEXT_PUBLIC_SUPABASE_URL" ]; then
    echo "❌ NEXT_PUBLIC_SUPABASE_URL manquante"
    exit 1
else
    echo "✅ NEXT_PUBLIC_SUPABASE_URL configurée: $NEXT_PUBLIC_SUPABASE_URL"
fi

if [ -z "$NEXT_PUBLIC_SUPABASE_ANON_KEY" ]; then
    echo "❌ NEXT_PUBLIC_SUPABASE_ANON_KEY manquante"
    exit 1
else
    echo "✅ NEXT_PUBLIC_SUPABASE_ANON_KEY configurée (longueur: ${#NEXT_PUBLIC_SUPABASE_ANON_KEY} caractères)"
fi

# Vérifier la longueur de la clé API
if [ ${#NEXT_PUBLIC_SUPABASE_ANON_KEY} -lt 100 ]; then
    echo "⚠️  ATTENTION: La clé API semble trop courte. Vérifiez qu'elle est complète."
fi

# Test de connexion avec curl
echo ""
echo "🌐 Test de connexion à Supabase..."

# Test de l'API REST
response=$(curl -s -o /dev/null -w "%{http_code}" \
    -H "apikey: $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
    -H "Authorization: Bearer $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
    "$NEXT_PUBLIC_SUPABASE_URL/rest/v1/products?select=id")

if [ "$response" = "200" ]; then
    echo "✅ Connexion Supabase réussie (HTTP 200)"
elif [ "$response" = "401" ]; then
    echo "❌ Erreur d'authentification (HTTP 401) - Clé API invalide"
    echo "   Vérifiez votre clé API dans le dashboard Supabase"
elif [ "$response" = "404" ]; then
    echo "❌ Table 'products' non trouvée (HTTP 404)"
    echo "   Exécutez le script SQL pour créer les tables"
else
    echo "❌ Erreur de connexion (HTTP $response)"
fi

# Test de l'API Auth
echo ""
echo "🔐 Test de l'API Auth..."

auth_response=$(curl -s -o /dev/null -w "%{http_code}" \
    -H "apikey: $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
    "$NEXT_PUBLIC_SUPABASE_URL/auth/v1/settings")

if [ "$auth_response" = "200" ]; then
    echo "✅ API Auth accessible"
else
    echo "❌ API Auth non accessible (HTTP $auth_response)"
fi

echo ""
echo "📋 Instructions:"
echo "================"
echo "1. Si la clé API est invalide:"
echo "   - Allez sur https://supabase.com/dashboard"
echo "   - Sélectionnez votre projet"
echo "   - Settings > API > Copiez la clé 'anon public'"
echo "   - Mettez à jour .env.local"
echo ""
echo "2. Si les tables n'existent pas:"
echo "   - Exécutez le script supabase-setup.sql"
echo "   - Puis insert-test-data.sql"
echo ""
echo "3. Redémarrez le serveur:"
echo "   npm run dev"

echo ""
echo "🎯 Test terminé !"
