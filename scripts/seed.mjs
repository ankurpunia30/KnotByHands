// scripts/seed.mjs
// Run with: node scripts/seed.mjs
// Seeds demo categories, products and variants into Supabase

import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// Load .env.local manually — no dotenv dependency needed
const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = join(__dirname, "../.env.local");
const envLines = readFileSync(envPath, "utf-8").split("\n");
for (const line of envLines) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) continue;
  const eqIndex = trimmed.indexOf("=");
  if (eqIndex === -1) continue;
  const key = trimmed.slice(0, eqIndex).trim();
  const value = trimmed.slice(eqIndex + 1).trim();
  if (!process.env[key]) process.env[key] = value;
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
// Use service role key for seeding (bypasses RLS). Falls back to anon key if not set.
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("❌  Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ─── Categories ────────────────────────────────────────────────────
const categories = [
  { id: "a1b2c3d4-0001-0000-0000-000000000001", name: "Bags & Purses",    slug: "bags",        description: "Handcrafted tote bags, sling bags and clutches" },
  { id: "a1b2c3d4-0002-0000-0000-000000000002", name: "Home Décor",       slug: "home-decor",  description: "Boho wall art, plant hangers & decorative baskets" },
  { id: "a1b2c3d4-0003-0000-0000-000000000003", name: "Toys & Amigurumi", slug: "toys",        description: "Adorable crocheted stuffed toys and characters" },
  { id: "a1b2c3d4-0004-0000-0000-000000000004", name: "Accessories",      slug: "accessories", description: "Headbands, scrunchies, keychains & more" },
];

// ─── Products ───────────────────────────────────────────────────────
const products = [
  // Bags
  { name: "Sunflower Tote Bag",      slug: "sunflower-tote-bag",    description: "A cheerful sunflower-motif tote bag handcrafted with 100% cotton yarn. Spacious enough for daily use, sturdy handles, fully lined interior. Perfect for a day out or grocery run.", price: 849,  compare_price: 1099, images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80", "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80"], category_id: "a1b2c3d4-0001-0000-0000-000000000001", stock: 12, is_featured: true,  is_active: true },
  { name: "Boho Sling Bag",          slug: "boho-sling-bag",         description: "A compact boho-style sling bag with a beautiful geometric pattern. Adjustable strap, inner zip pocket. Made with durable jute-cotton blend yarn.", price: 699,  compare_price: null, images: ["https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=80"], category_id: "a1b2c3d4-0001-0000-0000-000000000001", stock: 8,  is_featured: true,  is_active: true },
  { name: "Mini Coin Purse",         slug: "mini-coin-purse",        description: "A tiny, cute coin purse with a button closure. Great for storing cards, coins or small trinkets. Comes in multiple colors.", price: 299,  compare_price: 399,  images: ["https://images.unsplash.com/photo-1609503500065-2a4e4b4bd7c5?w=600&q=80"], category_id: "a1b2c3d4-0001-0000-0000-000000000001", stock: 25, is_featured: false, is_active: true },
  { name: "Market Basket Bag",       slug: "market-basket-bag",      description: "Open-weave market bag perfect for farmers markets and grocery shopping. Stretchy, lightweight and folds flat when empty.", price: 549,  compare_price: null, images: ["https://images.unsplash.com/photo-1615655406736-b37b2f36c707?w=600&q=80"], category_id: "a1b2c3d4-0001-0000-0000-000000000001", stock: 15, is_featured: false, is_active: true },
  // Home Décor
  { name: "Boho Wall Hanging",       slug: "boho-wall-hanging",      description: "A stunning macramé-inspired crochet wall hanging with natural wooden dowel. Adds a warm, earthy aesthetic to any living room or bedroom. Approx 45cm × 60cm.", price: 1199, compare_price: 1499, images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600&q=80"], category_id: "a1b2c3d4-0002-0000-0000-000000000002", stock: 6,  is_featured: true,  is_active: true },
  { name: "Plant Hanger Set (2 pcs)",slug: "plant-hanger-set",       description: "Set of 2 handmade crochet plant hangers. Fits pots up to 15cm diameter. Comes with wooden beads and natural twine. Great for balcony or window décor.", price: 649,  compare_price: null, images: ["https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80"], category_id: "a1b2c3d4-0002-0000-0000-000000000002", stock: 10, is_featured: false, is_active: true },
  { name: "Coaster Set (Set of 4)",  slug: "coaster-set-4",          description: "A beautiful set of 4 round crochet coasters made with thick cotton yarn. Protects your surfaces and adds a cozy touch to your table.", price: 399,  compare_price: 499,  images: ["https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"], category_id: "a1b2c3d4-0002-0000-0000-000000000002", stock: 20, is_featured: false, is_active: true },
  // Toys
  { name: "Amigurumi Bear Cub",      slug: "amigurumi-bear-cub",     description: "Meet Bruno — a 20cm handmade crochet bear cub filled with soft polyfill. Safe for children 3+. Made with hypoallergenic cotton yarn. A perfect gift for kids!", price: 799,  compare_price: 999,  images: ["https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80"], category_id: "a1b2c3d4-0003-0000-0000-000000000003", stock: 7,  is_featured: true,  is_active: true },
  { name: "Amigurumi Bunny",         slug: "amigurumi-bunny",        description: "A 18cm crocheted bunny with long floppy ears and a tiny bow tie. Soft, huggable and made from premium cotton. Great Easter or birthday gift.", price: 749,  compare_price: null, images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"], category_id: "a1b2c3d4-0003-0000-0000-000000000003", stock: 9,  is_featured: false, is_active: true },
  { name: "Crochet Rattle Toy",      slug: "crochet-rattle-toy",     description: "A safe and colorful crocheted rattle toy for babies. Soft bells inside make a gentle sound. 100% organic cotton — safe for infants.", price: 449,  compare_price: 549,  images: ["https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80"], category_id: "a1b2c3d4-0003-0000-0000-000000000003", stock: 18, is_featured: false, is_active: true },
  // Accessories
  { name: "Chunky Headband",         slug: "chunky-headband",        description: "A wide, cozy crochet headband perfect for winter or styling your hair. Available in multiple colors. Made with soft merino blend yarn.", price: 349,  compare_price: 449,  images: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"], category_id: "a1b2c3d4-0004-0000-0000-000000000004", stock: 30, is_featured: true,  is_active: true },
  { name: "Crochet Scrunchie Pack",  slug: "crochet-scrunchie-pack", description: "Pack of 3 handmade crochet scrunchies in complementary earthy tones. Gentle on hair, stretchy and durable. One size fits all.", price: 299,  compare_price: null, images: ["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80"], category_id: "a1b2c3d4-0004-0000-0000-000000000004", stock: 40, is_featured: false, is_active: true },
  { name: "Crochet Keychain Charm",  slug: "crochet-keychain-charm", description: "Tiny adorable crochet charms — choose from a strawberry, mushroom or sunflower. Makes a perfect gift or bag accessory. Approx 6cm.", price: 199,  compare_price: 249,  images: ["https://images.unsplash.com/photo-1609503500065-2a4e4b4bd7c5?w=600&q=80"], category_id: "a1b2c3d4-0004-0000-0000-000000000004", stock: 50, is_featured: false, is_active: true },
];

// ─── Variants ───────────────────────────────────────────────────────
const variantMap = {
  "sunflower-tote-bag":      [{ name: "Color", value: "Natural White", stock: 5, price_modifier: 0 }, { name: "Color", value: "Terracotta", stock: 4, price_modifier: 0 }, { name: "Color", value: "Sage Green", stock: 3, price_modifier: 50 }],
  "chunky-headband":         [{ name: "Color", value: "Cream", stock: 10, price_modifier: 0 }, { name: "Color", value: "Dusty Rose", stock: 10, price_modifier: 0 }, { name: "Color", value: "Charcoal", stock: 10, price_modifier: 0 }],
  "amigurumi-bear-cub":      [{ name: "Size", value: "Small (15cm)", stock: 4, price_modifier: -100 }, { name: "Size", value: "Medium (20cm)", stock: 2, price_modifier: 0 }, { name: "Size", value: "Large (28cm)", stock: 1, price_modifier: 200 }],
  "crochet-keychain-charm":  [{ name: "Style", value: "Strawberry", stock: 18, price_modifier: 0 }, { name: "Style", value: "Mushroom", stock: 16, price_modifier: 0 }, { name: "Style", value: "Sunflower", stock: 16, price_modifier: 0 }],
};

// ─── Seed runner ─────────────────────────────────────────────────────
async function seed() {
  console.log("🌱  Seeding KnotsByHand demo data...\n");

  // 1. Categories
  console.log("📂  Inserting categories...");
  const { error: catError } = await supabase.from("categories").upsert(categories, { onConflict: "slug" });
  if (catError) { console.error("❌  Categories:", catError.message); process.exit(1); }
  console.log(`   ✓  ${categories.length} categories done`);

  // 2. Products
  console.log("📦  Inserting products...");
  const { data: insertedProducts, error: prodError } = await supabase
    .from("products")
    .upsert(products, { onConflict: "slug" })
    .select("id, slug");
  if (prodError) { console.error("❌  Products:", prodError.message); process.exit(1); }
  console.log(`   ✓  ${insertedProducts.length} products done`);

  // 3. Variants
  console.log("🎨  Inserting variants...");
  const slugToId = Object.fromEntries(insertedProducts.map((p) => [p.slug, p.id]));
  let totalVariants = 0;

  for (const [slug, variants] of Object.entries(variantMap)) {
    const productId = slugToId[slug];
    if (!productId) { console.warn(`   ⚠️   Product not found for slug: ${slug}`); continue; }

    // Delete old variants for this product first (clean upsert)
    await supabase.from("product_variants").delete().eq("product_id", productId);

    const rows = variants.map((v) => ({ ...v, product_id: productId }));
    const { error: varError } = await supabase.from("product_variants").insert(rows);
    if (varError) { console.error(`❌  Variants for ${slug}:`, varError.message); continue; }
    totalVariants += rows.length;
  }
  console.log(`   ✓  ${totalVariants} variants done`);

  console.log("\n✅  Seed complete! Visit http://localhost:3000 to see the products.");
}

seed();
