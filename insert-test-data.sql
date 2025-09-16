-- Script d'insertion de données de test pour Pixorama
-- À exécuter dans l'éditeur SQL de Supabase

-- Insertion des produits de test
INSERT INTO products (id, name, slug, description, price, images, category, colors, pack_sizes, featured, rating, reviews, collection) VALUES
('1', 'Pack Rainbow 100', 'pack-rainbow-100', '100 stickers colorés pour créer vos premières œuvres pixel art. Parfait pour débuter !', 19.90, '["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400", "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400"]', 'packs', '["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7", "#DDA0DD", "#98D8C8", "#F7DC6F"]', '[100]', true, 4.8, 24, 'rainbow'),

('2', 'Pack Monochrome 200', 'pack-monochrome-200', '200 stickers en nuances de gris pour des créations élégantes et modernes.', 29.90, '["https://images.unsplash.com/photo-1557683316-973673baf926?w=400", "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400"]', 'packs', '["#000000", "#333333", "#666666", "#999999", "#CCCCCC", "#FFFFFF"]', '[200]', true, 4.6, 18, 'monochrome'),

('3', 'Kit Nature 500', 'kit-nature-500', 'Kit complet avec stickers verts et bruns pour créer des paysages naturels réalistes.', 49.90, '["https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400", "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"]', 'kits', '["#228B22", "#32CD32", "#8FBC8F", "#654321", "#8B4513", "#A0522D", "#D2691E", "#CD853F"]', '[500]', true, 4.9, 31, 'nature'),

('4', 'Collection Gaming 1000', 'collection-gaming-1000', '1000 stickers pour créer des univers gaming épiques. Inclut des couleurs néon et des tons sombres.', 89.90, '["https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400", "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400"]', 'collections', '["#00FF00", "#FF00FF", "#00FFFF", "#FF0000", "#0000FF", "#FFFF00", "#800080", "#008000"]', '[1000]', true, 4.7, 42, 'gaming'),

('5', 'Pack Pastel 150', 'pack-pastel-150', '150 stickers aux couleurs pastel douces pour des créations apaisantes et délicates.', 24.90, '["https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400", "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400"]', 'packs', '["#FFB6C1", "#FFC0CB", "#DDA0DD", "#98FB98", "#F0E68C", "#FFE4B5", "#E0E0E0", "#B0E0E6"]', '[150]', false, 4.5, 15, 'pastel'),

('6', 'Kit Abstract 300', 'kit-abstract-300', '300 stickers aux formes géométriques et couleurs vives pour des créations artistiques abstraites.', 39.90, '["https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400", "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400"]', 'kits', '["#FF1493", "#00CED1", "#FFD700", "#8A2BE2", "#FF6347", "#20B2AA", "#FF69B4", "#32CD32"]', '[300]', false, 4.4, 22, 'abstract');

-- Insertion des témoignages de test
INSERT INTO testimonials (id, name, avatar, text, rating) VALUES
('1', 'Marie L.', 'ML', 'J''adore mes stickers Pixorama ! J''ai créé une fresque magnifique dans ma chambre. La qualité est excellente et les couleurs sont vives.', 5),

('2', 'Thomas K.', 'TK', 'Parfait pour mes enfants. Ils passent des heures à créer des motifs sur leurs murs. Les stickers se collent et se décollent facilement.', 5),

('3', 'Sophie M.', 'SM', 'Service client au top ! J''ai eu un problème avec ma commande et ils ont réglé ça très rapidement. Je recommande vivement.', 5),

('4', 'Alexandre R.', 'AR', 'Les packs sont bien pensés avec un bon rapport qualité-prix. J''ai déjà commandé plusieurs fois et je ne suis jamais déçu.', 4),

('5', 'Camille D.', 'CD', 'Idéal pour personnaliser un espace de travail. Mes collègues sont jaloux de ma décoration murale unique !', 5),

('6', 'Julien P.', 'JP', 'Livraison rapide et emballage soigné. Les stickers sont exactement comme sur les photos. Très satisfait de mon achat.', 4);

-- Vérification des insertions
SELECT 'Produits insérés:' as info, COUNT(*) as count FROM products;
SELECT 'Témoignages insérés:' as info, COUNT(*) as count FROM testimonials;
