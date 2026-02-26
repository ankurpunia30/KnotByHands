<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# KnotsByHand — Crochet E-Commerce

## Project Overview
A Next.js 14 (App Router) e-commerce site for handmade crochet products. Built with TypeScript, Tailwind CSS v4, and Supabase.

## Rules
- **No file should exceed 200 lines**
- No login required for customers — guest checkout only
- Use Server Components by default; add `"use client"` only when needed
- All prices in INR, formatted with `formatPrice()` from `@/lib/utils`
- Use CSS variables for brand colors: `var(--primary)`, `var(--muted)`, `var(--accent)`, `var(--border)`
- All components must be mobile-first and responsive
- No heavy animations — keep UI clean and fast

## Tech Stack
- **Framework**: Next.js 14 App Router
- **Styling**: Tailwind CSS v4
- **Database**: Supabase (PostgreSQL)
- **Icons**: lucide-react
- **Utilities**: clsx + tailwind-merge via `cn()` helper

## Folder Structure
- `src/app/` — Next.js pages and API routes
- `src/components/` — Reusable components (ui/, layout/, cart/, home/, shop/, products/)
- `src/lib/` — Supabase clients, data-fetching functions, utilities
- `src/types/` — TypeScript interfaces
- `supabase/` — SQL schema and migrations

## Brand Colors
- Primary: `#c17b4a` (terracotta)
- Background: `#fdf8f3` (warm cream)
- Secondary: `#7d9b76` (sage green)
- Accent: `#e8d5c4`
- Dark: `#2d1f14`
