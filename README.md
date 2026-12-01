# Suto Ghor (সুতো ঘর) — Storefront & Admin Panel

Bangla-first handmade Bangladeshi textiles & crafts e-commerce platform with a Supabase (PostgreSQL + Auth + Storage + Row Level Security) backend and a completely lazy-loaded `/admin` panel.

---

## 1. Create the Supabase Backend (Free Tier)

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. In **Project Settings → API**, copy:
   - **Project URL**
   - **anon public key** (safe for the browser)
   - **service_role secret key** (CLI/server ONLY — never commit or expose to the browser)
3. Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```
   > **Security:** Never commit `.env` and never prefix `SUPABASE_SERVICE_ROLE_KEY` with `VITE_`.

---

## 2. Run Database Migrations

Migrations are version-controlled under `supabase/migrations/`.

- **Option A (Supabase SQL Editor):** Open `supabase/migrations/0001_phase1_core.sql` in the Supabase SQL Editor and click **Run**.
- **Option B (Supabase CLI):**
  ```bash
  supabase db push
  ```

---

## 3. Seed Initial Catalog Data

Load the 12 core products, categories, subcategories, 6 craft regions, and default store settings (no admin passwords are ever seeded):

```bash
npm run db:seed
```

---

## 4. Create the First Owner Account

Run the interactive one-time setup script in your terminal. It prompts for a username and a strong password (minimum 10 characters, uppercase, lowercase, number):

```bash
npm run admin:create-owner
```

---

## 5. Run Locally & Run Tests

```bash
# Install dependencies
npm install

# Run unit & security tests (auth/RBAC, order workflow, stock rules, sanitization)
npm test

# Type-check TypeScript modules
npm run typecheck

# Start local dev server (storefront at /, admin at /admin)
npm run dev

# Production build & bundle size check
npm run build
```

> **Local preview without Supabase:** If `.env` is not configured yet, visiting `/admin` displays a one-time local Owner setup form (with the same strong-password, lockout, RBAC, Zod validation, and order/stock rules) so you can test the full Phase 1 workflow offline immediately.

---

## 6. Deploy to a Free Host (Vercel / Netlify / Cloudflare Pages)

1. Connect your Git repository to Vercel, Netlify, or Cloudflare Pages.
2. Set build command `npm run build` and output directory `dist`.
3. Add **only** `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the host's Environment Variables panel.
4. Configure SPA rewrite (`/* -> /index.html`) so `/admin` and `/shop/...` deep links resolve cleanly.
