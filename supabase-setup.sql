-- Configuration de la base de données Supabase pour Pixorama
-- Tables pour l'e-commerce de stickers pixel art

-- Table des produits
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  images JSONB DEFAULT '[]',
  category VARCHAR(100),
  collection VARCHAR(100),
  pack_size INTEGER NOT NULL,
  colors JSONB DEFAULT '[]',
  in_stock BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des témoignages
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  avatar VARCHAR(255),
  text TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des commandes
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_email VARCHAR(255) NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  shipping_address JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des articles de commande
CREATE TABLE IF NOT EXISTS order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table du panier (pour les utilisateurs connectés)
CREATE TABLE IF NOT EXISTS cart_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_collection ON products(collection);
CREATE INDEX IF NOT EXISTS idx_orders_user_email ON orders(user_email);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_user_id ON cart_items(user_id);

-- RLS (Row Level Security) - à activer selon vos besoins
-- ALTER TABLE products ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

-- Insertion de données d'exemple
INSERT INTO products (name, slug, description, price, images, category, collection, pack_size, colors, in_stock, featured) VALUES
('Pack Rainbow 100', 'pack-rainbow-100', '100 stickers colorés pour créer vos premières œuvres pixel art.', 19.90, '["/products/rainbow-100-1.jpg"]', 'packs', 'rainbow', 100, '["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7", "#DDA0DD", "#FF9F43", "#10AC84"]', true, true),
('Pack Monochrome 200', 'pack-monochrome-200', '200 stickers en nuances de gris pour des créations élégantes.', 29.90, '["/products/monochrome-200-1.jpg"]', 'packs', 'monochrome', 200, '["#000000", "#333333", "#666666", "#999999", "#CCCCCC", "#FFFFFF"]', true, true),
('Kit Nature 500', 'kit-nature-500', 'Kit complet avec stickers verts et bruns pour créer des paysages naturels.', 49.90, '["/products/nature-kit-1.jpg"]', 'kits', 'nature', 500, '["#228B22", "#32CD32", "#8FBC8F", "#8B4513", "#A0522D", "#D2691E"]', true, true),
('Pack Gaming 100', 'pack-gaming-100', 'Couleurs vives inspirées des jeux vidéo rétro.', 24.90, '["/products/gaming-100-1.jpg"]', 'packs', 'gaming', 100, '["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF"]', true, false);

INSERT INTO testimonials (name, avatar, text, rating) VALUES
('Marie L.', 'ML', 'J''ai transformé ma chambre d''ado avec les packs Rainbow ! C''est génial de pouvoir créer quelque chose d''unique. Mes amies sont jalouses !', 5),
('Thomas R.', 'TR', 'Parfait pour décorer mon bureau de télétravail. Les stickers tiennent bien et les couleurs sont magnifiques. Je recommande !', 5),
('Sophie M.', 'SM', 'Mon fils de 8 ans adore créer des personnages avec les stickers. C''est devenu notre activité créative du weekend !', 5);
