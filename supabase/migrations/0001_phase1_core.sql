-- ============================================================================
-- Tanabona Backend Migration 0001 — Phase 1 Core Schema, RLS & Server RPCs
-- Supabase / PostgreSQL 15+
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. STAFF PROFILES (Username -> internal email mapping, roles, lockout, 2FA)
create table if not exists public.staff_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_.-]{3,32}$'),
  internal_email text not null unique,
  full_name text not null,
  role text not null check (role in ('owner', 'manager', 'content_editor', 'order_handler')),
  preferred_lang text not null default 'bn' check (preferred_lang in ('bn', 'en')),
  is_active boolean not null default true,
  must_change_password boolean not null default false,
  failed_login_attempts integer not null default 0,
  locked_until timestamptz,
  last_active_at timestamptz,
  totp_enabled boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. AUDIT LOGS (Immutable record of logins, failed logins, product & order changes)
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  actor_username text not null,
  action text not null,
  entity_type text not null,
  entity_id text,
  before_data jsonb,
  after_data jsonb,
  ip_hint text,
  created_at timestamptz not null default now()
);

create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at desc);

-- 3. CATEGORIES, SUBCATEGORIES, CRAFT REGIONS & SLUG REDIRECTS
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_bn text not null,
  description_en text not null default '',
  description_bn text not null default '',
  image_url text,
  illustration_type text not null default 'saree',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.subcategories (
  id uuid primary key default gen_random_uuid(),
  category_slug text not null references public.categories(slug) on update cascade on delete cascade,
  slug text not null unique,
  name_en text not null,
  name_bn text not null,
  description_en text not null default '',
  description_bn text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.craft_regions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_bn text not null,
  craft_en text not null,
  craft_bn text not null,
  technique_en text not null default '',
  technique_bn text not null default '',
  what_we_make_en text not null default '',
  what_we_make_bn text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.slug_redirects (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null check (entity_type in ('product', 'category', 'subcategory', 'page')),
  old_slug text not null unique,
  new_slug text not null,
  created_at timestamptz not null default now()
);

-- 4. MEDIA LIBRARY
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  folder text not null default 'general',
  storage_path text not null,
  url text not null,
  responsive_urls jsonb not null default '{}'::jsonb,
  poster_url text,
  mime_type text not null,
  size_bytes integer not null check (size_bytes > 0),
  width integer,
  height integer,
  alt_en text not null default '',
  alt_bn text not null default '',
  usage_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 5. PRODUCTS, VARIANTS & IMAGES
create table if not exists public.products (
  id text primary key,
  slug text not null unique,
  name_en text not null,
  name_bn text not null,
  short_desc_en text not null default '',
  short_desc_bn text not null default '',
  long_desc_en text not null default '',
  long_desc_bn text not null default '',
  category_slug text not null,
  subcategory_slug text not null,
  craft_region_slug text not null,
  craft_en text not null default '',
  craft_bn text not null default '',
  technique_en text not null default '',
  technique_bn text not null default '',
  hours_to_make integer not null default 12,
  badges text[] not null default '{}',
  tags text[] not null default '{}',
  colors jsonb not null default '[]'::jsonb,
  fabric_care_en text not null default '',
  fabric_care_bn text not null default '',
  size_info_en text not null default '',
  size_info_bn text not null default '',
  price integer not null check (price >= 0),
  compare_at_price integer,
  cost_price integer,
  sku text unique,
  stock_quantity integer not null default 10 check (stock_quantity >= 0),
  stock_reserved integer not null default 0 check (stock_reserved >= 0),
  low_stock_threshold integer not null default 3,
  weight_grams integer not null default 350,
  is_featured boolean not null default false,
  is_top_pick boolean not null default false,
  limited_drop_total integer,
  related_product_ids text[] not null default '{}',
  seo_title_en text not null default '',
  seo_title_bn text not null default '',
  seo_desc_en text not null default '',
  seo_desc_bn text not null default '',
  status text not null default 'published' check (status in ('draft', 'published', 'scheduled', 'archived')),
  scheduled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  label_en text not null,
  label_bn text not null,
  color_hex text,
  sku text,
  price_override integer,
  stock_quantity integer not null default 5 check (stock_quantity >= 0),
  stock_reserved integer not null default 0 check (stock_reserved >= 0)
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  media_id uuid references public.media_assets(id) on delete set null,
  url text not null,
  alt_en text not null default '',
  alt_bn text not null default '',
  focal_x integer not null default 50,
  focal_y integer not null default 50,
  sort_order integer not null default 0,
  is_main boolean not null default false,
  is_hover boolean not null default false
);

-- 6. ORDERS, ITEMS, TIMELINE & STOCK MOVEMENTS
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  source text not null default 'storefront' check (source in ('storefront', 'manual_phone', 'manual_facebook', 'sample')),
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  district text not null,
  address text not null,
  customer_note text not null default '',
  internal_note text not null default '',
  utm_source text,
  utm_medium text,
  utm_campaign text,
  subtotal integer not null check (subtotal >= 0),
  discount_amount integer not null default 0 check (discount_amount >= 0),
  delivery_charge integer not null default 0 check (delivery_charge >= 0),
  total integer not null check (total >= 0),
  payment_method text not null default 'cod' check (payment_method in ('cod', 'bkash', 'nagad', 'card')),
  payment_status text not null default 'cod_pending' check (payment_status in ('unpaid', 'cod_pending', 'cod_collected', 'paid', 'refunded')),
  status text not null default 'pending' check (status in (
    'pending', 'confirmed', 'packed', 'shipped', 'out_for_delivery',
    'delivered', 'cancelled', 'return_requested', 'returned', 'refunded'
  )),
  courier_name text,
  tracking_number text,
  cancel_reason text,
  return_reason text,
  refund_amount integer,
  refund_method text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_number on public.orders(order_number);
create index if not exists idx_orders_phone on public.orders(customer_phone);
create index if not exists idx_orders_status on public.orders(status);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text references public.products(id) on delete set null,
  product_name_en text not null,
  product_name_bn text not null,
  image_url text,
  variant_label text,
  unit_price integer not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0),
  craft_origin_text text
);

create table if not exists public.order_timeline (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  from_status text,
  to_status text not null,
  actor_username text not null default 'system',
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  delta_stock integer not null default 0,
  delta_reserved integer not null default 0,
  reason text not null,
  actor_username text not null default 'system',
  created_at timestamptz not null default now()
);

-- 7. STORE SETTINGS (Singleton)
create table if not exists public.store_settings (
  id integer primary key default 1 check (id = 1),
  store_name_en text not null default 'Tanabona',
  store_name_bn text not null default 'তানাবোনা',
  phone text not null default '+880 1700-000000',
  email text not null default 'orders@tanabona.example',
  address_en text not null default 'Dhanmondi, Dhaka, Bangladesh',
  address_bn text not null default 'ধানমন্ডি, ঢাকা, বাংলাদেশ',
  logo_url text not null default '/favicon.svg',
  favicon_url text not null default '/favicon.svg',
  currency text not null default 'BDT',
  order_number_prefix text not null default 'TB-2026-',
  accept_orders boolean not null default true,
  maintenance_mode boolean not null default false,
  session_timeout_hours integer not null default 8,
  payment_providers jsonb not null default '{
    "cod": { "enabled": true, "label": "Cash on Delivery" },
    "bkash": { "enabled": false, "status": "not_connected_yet", "label": "bKash" },
    "nagad": { "enabled": false, "status": "not_connected_yet", "label": "Nagad" },
    "card": { "enabled": false, "status": "not_connected_yet", "label": "Visa / Mastercard" }
  }'::jsonb,
  policies jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.store_settings (id) values (1) on conflict (id) do nothing;

-- ============================================================================
-- HELPER FUNCTION FOR RLS ROLE CHECKS
-- ============================================================================
create or replace function public.current_staff_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.staff_profiles
  where id = auth.uid() and is_active = true
  limit 1;
$$;

-- ============================================================================
-- ROW LEVEL SECURITY (Enforced on Server / Database)
-- ============================================================================
alter table public.staff_profiles enable row level security;
alter table public.audit_logs enable row level security;
alter table public.categories enable row level security;
alter table public.subcategories enable row level security;
alter table public.craft_regions enable row level security;
alter table public.slug_redirects enable row level security;
alter table public.media_assets enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_timeline enable row level security;
alter table public.stock_movements enable row level security;
alter table public.store_settings enable row level security;

-- Staff profiles: self read; Owner full control
create policy "staff_self_read" on public.staff_profiles
  for select using (id = auth.uid() or public.current_staff_role() = 'owner');
create policy "staff_self_update_safe" on public.staff_profiles
  for update using (id = auth.uid()) with check (id = auth.uid());
create policy "staff_owner_manage" on public.staff_profiles
  for all using (public.current_staff_role() = 'owner');

-- Audit logs: Owner & Manager can read; writes via RPC/authenticated staff
create policy "audit_read_managers" on public.audit_logs
  for select using (public.current_staff_role() in ('owner', 'manager'));
create policy "audit_insert_staff" on public.audit_logs
  for insert with check (public.current_staff_role() is not null);

-- Catalog tables: Public read published; Owner/Manager/Content Editor write
create policy "categories_public_read" on public.categories for select using (true);
create policy "categories_editor_write" on public.categories
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

create policy "subcategories_public_read" on public.subcategories for select using (true);
create policy "subcategories_editor_write" on public.subcategories
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

create policy "regions_public_read" on public.craft_regions for select using (true);
create policy "regions_editor_write" on public.craft_regions
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

create policy "redirects_public_read" on public.slug_redirects for select using (true);
create policy "redirects_editor_write" on public.slug_redirects
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

create policy "media_public_read" on public.media_assets for select using (true);
create policy "media_editor_write" on public.media_assets
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

create policy "products_public_published_read" on public.products
  for select using (
    status = 'published'
    or (status = 'scheduled' and scheduled_at <= now())
    or public.current_staff_role() is not null
  );
create policy "products_editor_write" on public.products
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));
create policy "products_order_handler_stock_update" on public.products
  for update using (public.current_staff_role() = 'order_handler');

create policy "variants_public_read" on public.product_variants for select using (true);
create policy "variants_editor_write" on public.product_variants
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor', 'order_handler'));

create policy "images_public_read" on public.product_images for select using (true);
create policy "images_editor_write" on public.product_images
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

-- Orders: NEVER publicly readable! Only Owner, Manager, Order Handler.
create policy "orders_staff_access" on public.orders
  for all using (public.current_staff_role() in ('owner', 'manager', 'order_handler'));
create policy "order_items_staff_access" on public.order_items
  for all using (public.current_staff_role() in ('owner', 'manager', 'order_handler'));
create policy "order_timeline_staff_access" on public.order_timeline
  for all using (public.current_staff_role() in ('owner', 'manager', 'order_handler'));
create policy "stock_movements_staff_access" on public.stock_movements
  for all using (public.current_staff_role() in ('owner', 'manager', 'order_handler'));

-- Settings: Public read basic config; Owner/Manager update
create policy "settings_public_read" on public.store_settings for select using (true);
create policy "settings_owner_manager_write" on public.store_settings
  for update using (public.current_staff_role() in ('owner', 'manager'));

-- ============================================================================
-- SERVER-SIDE RPC FUNCTIONS (SECURITY DEFINER)
-- ============================================================================

-- A) Resolve username -> internal email with lockout enforcement (5 failed attempts -> 15 min lock)
create or replace function public.resolve_staff_login(p_username text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_staff public.staff_profiles%rowtype;
begin
  select * into v_staff
  from public.staff_profiles
  where lower(username) = lower(trim(p_username))
  limit 1;

  if not found or not v_staff.is_active then
    return jsonb_build_object('ok', false, 'error', 'invalid_credentials');
  end if;

  if v_staff.locked_until is not null and v_staff.locked_until > now() then
    return jsonb_build_object(
      'ok', false,
      'error', 'locked',
      'locked_until', v_staff.locked_until
    );
  end if;

  return jsonb_build_object(
    'ok', true,
    'internal_email', v_staff.internal_email
  );
end;
$$;

-- B) Record login attempt & audit entry
create or replace function public.record_login_attempt(p_username text, p_success boolean)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_staff public.staff_profiles%rowtype;
  v_next_fails integer;
begin
  select * into v_staff
  from public.staff_profiles
  where lower(username) = lower(trim(p_username))
  limit 1;

  if found then
    if p_success then
      update public.staff_profiles
      set failed_login_attempts = 0, locked_until = null, last_active_at = now()
      where id = v_staff.id;
    else
      v_next_fails := v_staff.failed_login_attempts + 1;
      update public.staff_profiles
      set failed_login_attempts = v_next_fails,
          locked_until = case when v_next_fails >= 5 then now() + interval '15 minutes' else locked_until end
      where id = v_staff.id;
    end if;
  end if;

  insert into public.audit_logs (actor_id, actor_username, action, entity_type, entity_id, after_data)
  values (
    v_staff.id,
    coalesce(v_staff.username, lower(trim(p_username))),
    case when p_success then 'login_success' else 'login_failed' end,
    'auth',
    v_staff.id::text,
    jsonb_build_object('success', p_success)
  );
end;
$$;

-- C) Public order tracking (returns ONLY status timeline & item titles — no personal data)
create or replace function public.track_order_public(p_order_number text, p_phone text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders%rowtype;
  v_timeline jsonb;
  v_items jsonb;
begin
  select * into v_order
  from public.orders
  where upper(order_number) = upper(trim(p_order_number))
    and regexp_replace(customer_phone, '[^0-9]', '', 'g') = regexp_replace(trim(p_phone), '[^0-9]', '', 'g')
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'not_found');
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'to_status', to_status,
    'note', note,
    'created_at', created_at
  ) order by created_at asc), '[]'::jsonb)
  into v_timeline
  from public.order_timeline
  where order_id = v_order.id;

  select coalesce(jsonb_agg(jsonb_build_object(
    'product_name_en', product_name_en,
    'product_name_bn', product_name_bn,
    'quantity', quantity
  )), '[]'::jsonb)
  into v_items
  from public.order_items
  where order_id = v_order.id;

  return jsonb_build_object(
    'ok', true,
    'order_number', v_order.order_number,
    'status', v_order.status,
    'payment_status', v_order.payment_status,
    'courier_name', v_order.courier_name,
    'tracking_number', v_order.tracking_number,
    'created_at', v_order.created_at,
    'timeline', v_timeline,
    'items', v_items
  );
end;
$$;
