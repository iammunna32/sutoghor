-- ============================================================================
-- Migration 0002 — Explicit Schema, Table & RPC Grants for Supabase Roles
-- (Row Level Security still enforces every per-role policy on all tables)
-- ============================================================================

grant usage on schema public to anon, authenticated, service_role;

-- Service role (CLI seed / create-owner scripts)
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;

-- Public read-only catalog access (RLS filters products to published only)
grant select on
  public.categories,
  public.subcategories,
  public.craft_regions,
  public.slug_redirects,
  public.media_assets,
  public.products,
  public.product_variants,
  public.product_images,
  public.store_settings
to anon, authenticated;

-- Authenticated staff access (strictly gated by RLS policies per role)
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- RPC execution grants
grant execute on function public.resolve_staff_login(text) to anon, authenticated, service_role;
grant execute on function public.record_login_attempt(text, boolean) to anon, authenticated, service_role;
grant execute on function public.track_order_public(text, text) to anon, authenticated, service_role;
