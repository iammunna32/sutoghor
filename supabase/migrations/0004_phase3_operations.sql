-- ============================================================================
-- Tanabona Backend Migration 0004 — Phase 3 Operations, Marketing & Analytics
-- ============================================================================

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null unique,
  email text,
  district text not null default 'Dhaka',
  address text not null default '',
  notes text not null default '',
  tags text[] not null default '{}',
  is_anonymized boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  type text not null check (type in ('percent', 'fixed', 'free_delivery')),
  value integer not null default 0 check (value >= 0),
  min_spend integer not null default 0 check (min_spend >= 0),
  start_date timestamptz,
  end_date timestamptz,
  usage_limit integer,
  used_count integer not null default 0,
  applicable_category text,
  first_order_only boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.delivery_zones (
  district_id text primary key,
  division_en text not null,
  division_bn text not null,
  district_en text not null,
  district_bn text not null,
  charge integer not null default 130 check (charge >= 0),
  min_days integer not null default 3,
  max_days integer not null default 5,
  free_threshold integer not null default 3000,
  cod_available boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id text not null,
  reviewer_name text not null,
  city text not null default 'Dhaka',
  rating integer not null check (rating between 1 and 5),
  comment_en text not null default '',
  comment_bn text not null default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_reply text not null default '',
  pinned_homepage boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  contact text not null,
  message_type text not null default 'contact' check (message_type in ('contact', 'gift_enquiry')),
  subject text not null default '',
  body text not null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved')),
  internal_note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.short_links (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  destination_path text not null default '/shop',
  utm_source text not null default '',
  utm_medium text not null default '',
  utm_campaign text not null default '',
  utm_content text not null default '',
  utm_term text not null default '',
  click_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  first_name text not null default '',
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  created_at timestamptz not null default now()
);

create table if not exists public.email_templates (
  key text primary key,
  subject_en text not null,
  subject_bn text not null,
  body_en text not null,
  body_bn text not null,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.customers enable row level security;
alter table public.coupons enable row level security;
alter table public.delivery_zones enable row level security;
alter table public.reviews enable row level security;
alter table public.messages enable row level security;
alter table public.short_links enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.email_templates enable row level security;

-- RLS Policies
create policy "customers_ops_access" on public.customers
  for all using (public.current_staff_role() in ('owner', 'manager', 'order_handler'));

create policy "coupons_public_active_read" on public.coupons
  for select using (is_active = true or public.current_staff_role() in ('owner', 'manager'));
create policy "coupons_manager_write" on public.coupons
  for all using (public.current_staff_role() in ('owner', 'manager'));

create policy "delivery_zones_public_read" on public.delivery_zones for select using (true);
create policy "delivery_zones_manager_write" on public.delivery_zones
  for all using (public.current_staff_role() in ('owner', 'manager'));

create policy "reviews_public_approved_read" on public.reviews
  for select using (status = 'approved' or public.current_staff_role() in ('owner', 'manager', 'content_editor'));
create policy "reviews_editor_write" on public.reviews
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

create policy "messages_staff_access" on public.messages
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor', 'order_handler'));

create policy "short_links_public_read" on public.short_links for select using (true);
create policy "short_links_manager_write" on public.short_links
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

create policy "newsletter_staff_read" on public.newsletter_subscribers
  for all using (public.current_staff_role() in ('owner', 'manager'));

create policy "email_templates_manager_access" on public.email_templates
  for all using (public.current_staff_role() in ('owner', 'manager'));

-- Explicit Role Grants
grant select on public.coupons, public.delivery_zones, public.reviews, public.short_links to anon, authenticated;
grant select, insert, update, delete on
  public.customers, public.coupons, public.delivery_zones, public.reviews,
  public.messages, public.short_links, public.newsletter_subscribers, public.email_templates
to authenticated;
grant all on
  public.customers, public.coupons, public.delivery_zones, public.reviews,
  public.messages, public.short_links, public.newsletter_subscribers, public.email_templates
to service_role;

-- Seed 5 Sample Coupons
insert into public.coupons (code, type, value, min_spend, first_order_only, is_active) values
  ('TANABONA10', 'percent', 10, 1000, false, true),
  ('WELCOME15', 'percent', 15, 1500, true, true),
  ('FREESHIP', 'free_delivery', 0, 1200, false, true),
  ('FESTIVAL500', 'fixed', 500, 4000, false, true),
  ('KANTHA12', 'percent', 12, 1800, false, true)
on conflict (code) do nothing;
