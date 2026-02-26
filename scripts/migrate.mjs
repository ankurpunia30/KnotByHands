// scripts/migrate.mjs — Run with: node scripts/migrate.mjs
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = join(__dirname, "../.env.local");
const envLines = readFileSync(envPath, "utf-8").split("\n");
for (const line of envLines) {
  const t = line.trim();
  if (!t || t.startsWith("#")) continue;
  const eq = t.indexOf("=");
  if (eq === -1) continue;
  const k = t.slice(0, eq).trim();
  const v = t.slice(eq + 1).trim();
  if (!process.env[k]) process.env[k] = v;
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Run migration directly via REST
const res = await fetch(
  `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/rpc/exec_sql`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
    },
    body: JSON.stringify({
      sql: `ALTER TABLE orders ADD COLUMN IF NOT EXISTS razorpay_order_id TEXT, ADD COLUMN IF NOT EXISTS razorpay_payment_id TEXT;`,
    }),
  }
);

if (res.ok) {
  console.log("✅ Migration applied: razorpay_order_id + razorpay_payment_id columns added.");
} else {
  // exec_sql RPC may not exist — verify by checking columns instead
  const { data, error } = await supabase.from("orders").select("*").limit(1);
  if (error) {
    console.error("❌ Could not connect:", error.message);
  } else {
    const cols = data?.length ? Object.keys(data[0]) : [];
    const hasCol = cols.includes("razorpay_order_id");
    if (hasCol) {
      console.log("✅ Columns already exist — migration not needed.");
    } else {
      console.log("⚠️  Could not run migration automatically.");
      console.log("   Please run this in Supabase SQL Editor:");
      console.log("   ALTER TABLE orders ADD COLUMN IF NOT EXISTS razorpay_order_id TEXT, ADD COLUMN IF NOT EXISTS razorpay_payment_id TEXT;");
    }
  }
}
