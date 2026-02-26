# 🧶 KnotsByHand — Handmade Crochet E-Commerce

A modern, mobile-first e-commerce store for handcrafted crochet products. Built with **Next.js 14**, **Tailwind CSS**, and **Supabase**.

## ✨ Features
- Guest checkout — no login required
- Product catalog with category filters, search & sort
- Cart with localStorage persistence
- Razorpay payment gateway (Phase 3)
- Email + WhatsApp invoice delivery (Phase 3)
- Owner dashboard with analytics (Phase 4)
- Order tracking without login (Phase 5)

## 🚀 Getting Started

### 1. Setup Environment
```bash
cp .env.example .env.local
# Fill in your Supabase credentials
```

### 2. Setup Database
- Create a new project on [supabase.com](https://supabase.com)
- Copy your Project URL and anon key into `.env.local`
- Run `supabase/schema.sql` in the Supabase SQL Editor

### 3. Install & Run
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure
```
src/
├── app/              # Pages (App Router)
│   ├── page.tsx      # Homepage
│   └── shop/         # Shop page
├── components/
│   ├── cart/         # Cart context & buttons
│   ├── home/         # Homepage sections
│   ├── layout/       # Header, Footer
│   ├── products/     # ProductCard
│   ├── shop/         # Filter bar, product grid
│   └── ui/           # Button, WhatsApp button
├── lib/
│   ├── supabase/     # Supabase clients (server/client)
│   ├── products.ts   # Data fetching
│   └── utils.ts      # Helpers (cn, formatPrice)
├── types/            # TypeScript interfaces
supabase/
└── schema.sql        # Database schema
```

## 🛠️ Tech Stack
| Tool | Purpose |
|---|---|
| Next.js 14 | Framework (App Router + SSR) |
| Tailwind CSS v4 | Styling |
| Supabase | Database + Storage |
| Razorpay | Payments (Phase 3) |
| Nodemailer | Invoice emails (Phase 3) |
| Twilio | WhatsApp invoices (Phase 3) |
| lucide-react | Icons |

## 🎨 Brand Colors
- **Primary**: `#c17b4a` (Terracotta)
- **Background**: `#fdf8f3` (Warm Cream)
- **Secondary**: `#7d9b76` (Sage Green)

## 📌 Build Phases
- [x] **Phase 1** — Setup, Homepage, Shop page
- [ ] **Phase 2** — Product detail, Cart, Checkout
- [ ] **Phase 3** — Payment + Invoice delivery
- [ ] **Phase 4** — Owner Dashboard
- [ ] **Phase 5** — Track order, About, Contact, SEO
