-- ============================================
-- Demo Seed Data for KnotsByHand
-- Run AFTER schema.sql in Supabase SQL Editor
-- ============================================

-- Categories
INSERT INTO categories (id, name, slug, description) VALUES
  ('a1b2c3d4-0001-0000-0000-000000000001', 'Bags & Purses',     'bags',        'Handcrafted tote bags, sling bags and clutches'),
  ('a1b2c3d4-0002-0000-0000-000000000002', 'Home Décor',        'home-decor',  'Boho wall art, plant hangers & decorative baskets'),
  ('a1b2c3d4-0003-0000-0000-000000000003', 'Toys & Amigurumi',  'toys',        'Adorable crocheted stuffed toys and characters'),
  ('a1b2c3d4-0004-0000-0000-000000000004', 'Accessories',       'accessories', 'Headbands, scrunchies, keychains & more')
ON CONFLICT (slug) DO NOTHING;

-- Products — Bags & Purses
INSERT INTO products (name, slug, description, price, compare_price, images, category_id, stock, is_featured, is_active) VALUES
(
  'Sunflower Tote Bag',
  'sunflower-tote-bag',
  'A cheerful sunflower-motif tote bag handcrafted with 100% cotton yarn. Spacious enough for daily use, sturdy handles, fully lined interior. Perfect for a day out or grocery run.',
  849,
  1099,
  ARRAY['https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80',
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80'],
  'a1b2c3d4-0001-0000-0000-000000000001',
  12, TRUE, TRUE
),
(
  'Boho Sling Bag',
  'boho-sling-bag',
  'A compact boho-style sling bag with a beautiful geometric pattern. Adjustable strap, inner zip pocket. Made with durable jute-cotton blend yarn.',
  699,
  NULL,
  ARRAY['https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=80'],
  'a1b2c3d4-0001-0000-0000-000000000001',
  8, TRUE, TRUE
),
(
  'Mini Coin Purse',
  'mini-coin-purse',
  'A tiny, cute coin purse with a button closure. Great for storing cards, coins or small trinkets. Comes in multiple colors.',
  299,
  399,
  ARRAY['https://images.unsplash.com/photo-1609503500065-2a4e4b4bd7c5?w=600&q=80'],
  'a1b2c3d4-0001-0000-0000-000000000001',
  25, FALSE, TRUE
),
(
  'Market Basket Bag',
  'market-basket-bag',
  'Open-weave market bag perfect for farmers markets and grocery shopping. Stretchy, lightweight and folds flat when empty.',
  549,
  NULL,
  ARRAY['https://images.unsplash.com/photo-1615655406736-b37b2f36c707?w=600&q=80'],
  'a1b2c3d4-0001-0000-0000-000000000001',
  15, FALSE, TRUE
),

-- Products — Home Décor
(
  'Boho Wall Hanging',
  'boho-wall-hanging',
  'A stunning macramé-inspired crochet wall hanging with natural wooden dowel. Adds a warm, earthy aesthetic to any living room or bedroom. Approx 45cm × 60cm.',
  1199,
  1499,
  ARRAY['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
        'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600&q=80'],
  'a1b2c3d4-0002-0000-0000-000000000002',
  6, TRUE, TRUE
),
(
  'Plant Hanger Set (2 pcs)',
  'plant-hanger-set',
  'Set of 2 handmade crochet plant hangers. Fits pots up to 15cm diameter. Comes with wooden beads and natural twine. Great for balcony or window décor.',
  649,
  NULL,
  ARRAY['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80'],
  'a1b2c3d4-0002-0000-0000-000000000002',
  10, FALSE, TRUE
),
(
  'Coaster Set (Set of 4)',
  'coaster-set-4',
  'A beautiful set of 4 round crochet coasters made with thick cotton yarn. Protects your surfaces and adds a cozy touch to your table.',
  399,
  499,
  ARRAY['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80'],
  'a1b2c3d4-0002-0000-0000-000000000002',
  20, FALSE, TRUE
),

-- Products — Toys & Amigurumi
(
  'Amigurumi Bear Cub',
  'amigurumi-bear-cub',
  'Meet Bruno — a 20cm handmade crochet bear cub filled with soft polyfill. Safe for children 3+. Made with hypoallergenic cotton yarn. A perfect gift for kids!',
  799,
  999,
  ARRAY['https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80'],
  'a1b2c3d4-0003-0000-0000-000000000003',
  7, TRUE, TRUE
),
(
  'Amigurumi Bunny',
  'amigurumi-bunny',
  'A 18cm crocheted bunny with long floppy ears and a tiny bow tie. Soft, huggable and made from premium cotton. Great Easter or birthday gift.',
  749,
  NULL,
  ARRAY['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'],
  'a1b2c3d4-0003-0000-0000-000000000003',
  9, FALSE, TRUE
),
(
  'Crochet Rattle Toy',
  'crochet-rattle-toy',
  'A safe and colorful crocheted rattle toy for babies. Soft bells inside make a gentle sound. 100% organic cotton — safe for infants.',
  449,
  549,
  ARRAY['https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80'],
  'a1b2c3d4-0003-0000-0000-000000000003',
  18, FALSE, TRUE
),

-- Products — Accessories
(
  'Chunky Headband',
  'chunky-headband',
  'A wide, cozy crochet headband perfect for winter or styling your hair. Available in multiple colors. Made with soft merino blend yarn.',
  349,
  449,
  ARRAY['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80'],
  'a1b2c3d4-0004-0000-0000-000000000004',
  30, TRUE, TRUE
),
(
  'Crochet Scrunchie Pack (3 pcs)',
  'crochet-scrunchie-pack',
  'Pack of 3 handmade crochet scrunchies in complementary earthy tones. Gentle on hair, stretchy and durable. One size fits all.',
  299,
  NULL,
  ARRAY['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80'],
  'a1b2c3d4-0004-0000-0000-000000000004',
  40, FALSE, TRUE
),
(
  'Crochet Keychain Charm',
  'crochet-keychain-charm',
  'Tiny adorable crochet charms — choose from a strawberry, mushroom or sunflower. Makes a perfect gift or bag accessory. Approx 6cm.',
  199,
  249,
  ARRAY['https://images.unsplash.com/photo-1609503500065-2a4e4b4bd7c5?w=600&q=80'],
  'a1b2c3d4-0004-0000-0000-000000000004',
  50, FALSE, TRUE
);

-- Variants for Sunflower Tote Bag (colors)
INSERT INTO product_variants (product_id, name, value, stock, price_modifier)
SELECT id, 'Color', 'Natural White', 5, 0    FROM products WHERE slug = 'sunflower-tote-bag'
UNION ALL
SELECT id, 'Color', 'Terracotta',    4, 0    FROM products WHERE slug = 'sunflower-tote-bag'
UNION ALL
SELECT id, 'Color', 'Sage Green',    3, 50   FROM products WHERE slug = 'sunflower-tote-bag';

-- Variants for Chunky Headband (colors)
INSERT INTO product_variants (product_id, name, value, stock, price_modifier)
SELECT id, 'Color', 'Cream',         10, 0   FROM products WHERE slug = 'chunky-headband'
UNION ALL
SELECT id, 'Color', 'Dusty Rose',    10, 0   FROM products WHERE slug = 'chunky-headband'
UNION ALL
SELECT id, 'Color', 'Charcoal',      10, 0   FROM products WHERE slug = 'chunky-headband';

-- Variants for Amigurumi Bear Cub (size)
INSERT INTO product_variants (product_id, name, value, stock, price_modifier)
SELECT id, 'Size', 'Small (15cm)',   4, -100  FROM products WHERE slug = 'amigurumi-bear-cub'
UNION ALL
SELECT id, 'Size', 'Medium (20cm)',  2, 0     FROM products WHERE slug = 'amigurumi-bear-cub'
UNION ALL
SELECT id, 'Size', 'Large (28cm)',   1, 200   FROM products WHERE slug = 'amigurumi-bear-cub';

-- Variants for Keychain Charm (style)
INSERT INTO product_variants (product_id, name, value, stock, price_modifier)
SELECT id, 'Style', 'Strawberry',    18, 0   FROM products WHERE slug = 'crochet-keychain-charm'
UNION ALL
SELECT id, 'Style', 'Mushroom',      16, 0   FROM products WHERE slug = 'crochet-keychain-charm'
UNION ALL
SELECT id, 'Style', 'Sunflower',     16, 0   FROM products WHERE slug = 'crochet-keychain-charm';
