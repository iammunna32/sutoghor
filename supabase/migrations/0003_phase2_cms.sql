-- ============================================================================
-- Tanabona Backend Migration 0003 — Phase 2 CMS, Pages, Versions & Theme
-- ============================================================================

create table if not exists public.site_content (
  key text primary key,
  draft_data jsonb not null default '{}'::jsonb,
  published_data jsonb not null default '{}'::jsonb,
  updated_by text not null default 'system',
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists public.content_versions (
  id uuid primary key default gen_random_uuid(),
  content_key text not null,
  version_number integer not null,
  snapshot jsonb not null,
  actor_username text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_content_versions_key
  on public.content_versions(content_key, version_number desc);

create table if not exists public.cms_pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title_en text not null,
  title_bn text not null,
  seo_title_en text not null default '',
  seo_title_bn text not null default '',
  seo_desc_en text not null default '',
  seo_desc_bn text not null default '',
  blocks jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published')),
  updated_by text not null default 'system',
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.site_content enable row level security;
alter table public.content_versions enable row level security;
alter table public.cms_pages enable row level security;

-- Public read-only access for published content & pages
create policy "site_content_public_read" on public.site_content
  for select using (true);
create policy "site_content_editor_write" on public.site_content
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

create policy "content_versions_editor_access" on public.content_versions
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

create policy "cms_pages_public_read" on public.cms_pages
  for select using (status = 'published' or public.current_staff_role() in ('owner', 'manager', 'content_editor'));
create policy "cms_pages_editor_write" on public.cms_pages
  for all using (public.current_staff_role() in ('owner', 'manager', 'content_editor'));

-- Explicit Supabase role grants
grant select on public.site_content, public.cms_pages to anon, authenticated;
grant select, insert, update, delete on public.site_content, public.content_versions, public.cms_pages to authenticated;
grant all on public.site_content, public.content_versions, public.cms_pages to service_role;
