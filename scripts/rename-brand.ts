/**
 * One-time Supabase database brand rename script: Tanabona (তানাবোনা) -> Suto Ghor (সুতো ঘর)
 *
 * - Runs in DRY-RUN mode by default: prints every planned change (table, column, row id, old/new snippets).
 * - Only writes to Supabase when passed `--apply`.
 * - Saves a JSON backup of all affected rows before applying any updates.
 * - Uses SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY from `.env` on the local machine only.
 *
 * Usage:
 *   npm run brand:rename            # Dry run (default)
 *   npm run brand:rename -- --apply # Backup + apply updates
 */
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const APPLY = process.argv.includes('--apply');

interface TableSpec {
  table: string;
  idColumn: string;
  columns: string[];
}

const TABLES: TableSpec[] = [
  {
    table: 'store_settings',
    idColumn: 'id',
    columns: [
      'store_name_en',
      'store_name_bn',
      'email',
      'address_en',
      'address_bn',
      'order_number_prefix',
      'policies'
    ]
  },
  {
    table: 'site_content',
    idColumn: 'key',
    columns: ['draft_data', 'published_data']
  },
  {
    table: 'cms_pages',
    idColumn: 'slug',
    columns: ['title_en', 'title_bn', 'body_en', 'body_bn', 'seo_title_en', 'seo_title_bn', 'seo_desc_en', 'seo_desc_bn']
  },
  {
    table: 'products',
    idColumn: 'id',
    columns: [
      'slug',
      'name_en',
      'name_bn',
      'short_desc_en',
      'short_desc_bn',
      'long_desc_en',
      'long_desc_bn',
      'seo_title_en',
      'seo_title_bn',
      'seo_desc_en',
      'seo_desc_bn',
      'images'
    ]
  },
  {
    table: 'categories',
    idColumn: 'slug',
    columns: ['name_en', 'name_bn', 'description_en', 'description_bn']
  },
  {
    table: 'subcategories',
    idColumn: 'slug',
    columns: ['name_en', 'name_bn', 'description_en', 'description_bn']
  },
  {
    table: 'craft_regions',
    idColumn: 'slug',
    columns: ['name_en', 'name_bn', 'craft_en', 'craft_bn', 'technique_en', 'technique_bn', 'what_we_make_en', 'what_we_make_bn']
  },
  {
    table: 'discount_codes',
    idColumn: 'id',
    columns: ['code', 'title_en', 'title_bn']
  },
  {
    table: 'short_links',
    idColumn: 'id',
    columns: ['slug', 'target_url', 'utm_source', 'utm_medium', 'utm_campaign']
  },
  {
    table: 'email_templates',
    idColumn: 'id',
    columns: ['subject_en', 'subject_bn', 'body_en', 'body_bn', 'from_name']
  },
  {
    table: 'product_reviews',
    idColumn: 'id',
    columns: ['title', 'body', 'reply_text']
  },
  {
    table: 'contact_messages',
    idColumn: 'id',
    columns: ['subject', 'message']
  }
];

function transformString(input: string, column: string): string {
  let out = input;

  // Order prefix update for new orders (never touches existing orders table)
  if (column === 'order_number_prefix' && /^TB-/i.test(out)) {
    out = out.replace(/^TB-/i, 'SG-');
  }

  // Brand-specific patterns first (leaves tagline & ordinary weaving words like "বোনা" untouched)
  out = out.replace(/@tanabona\.demo/gi, '@sutoghor');
  out = out.replace(/TANABONA10/g, 'SUTOGHOR10');
  out = out.replace(/https?:\/\/(?:www\.)?tanabona\.(?:example|com|link)/gi, 'https://sutoghor.vercel.app');
  out = out.replace(/([a-zA-Z0-9._%+-]+)@tanabona\.example/gi, '$1@sutoghor.com');
  out = out.replace(/([a-zA-Z0-9._%+-]+)@tanabona\.internal/gi, '$1@sutoghor.internal');
  out = out.replace(/tanabona\.(?:example|com|link)/gi, 'sutoghor.vercel.app');

  // Rewrite brand-meaning copy if present in CMS rows
  out = out.replace(/What is Tanabona\?/gi, 'What does Suto Ghor mean?');
  out = out.replace(/তানাবোনা কী\?/g, 'সুতো ঘর মানে কী?');

  // Bangla inflections
  out = out.replace(/তানাবোনার/g, 'সুতো ঘরের');
  out = out.replace(/তানাবোনায়/g, 'সুতো ঘরে');
  out = out.replace(/তানাবোনা/g, 'সুতো ঘর');
  out = out.replace(/তানা[\s-]বোনা/g, 'সুতো ঘর');

  // English brand forms
  out = out.replace(/Tana[\s-]Bona/g, 'Suto Ghor');
  out = out.replace(/Tanabona/g, 'Suto Ghor');
  out = out.replace(/TANABONA/g, 'SUTO GHOR');
  out = out.replace(/tanabona/g, 'sutoghor');

  return out;
}

function transformValue(val: unknown, column: string): unknown {
  if (typeof val === 'string') {
    return transformString(val, column);
  }
  if (Array.isArray(val)) {
    return val.map((item) => transformValue(item, column));
  }
  if (val && typeof val === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      out[k] = transformValue(v, column);
    }
    return out;
  }
  return val;
}

function snippet(val: unknown): string {
  const s = typeof val === 'string' ? val : JSON.stringify(val);
  return s.length > 140 ? `${s.slice(0, 140)}...` : s;
}

interface ChangeRecord {
  table: string;
  idColumn: string;
  rowId: string | number;
  column: string;
  oldValue: unknown;
  newValue: unknown;
}

async function main() {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env');
    process.exit(1);
  }

  const sb = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });

  console.log(`\n=== Suto Ghor Database Brand Rename (${APPLY ? 'APPLY MODE' : 'DRY-RUN MODE'}) ===\n`);

  const changes: ChangeRecord[] = [];
  const backupRows: Record<string, unknown[]> = {};
  const skippedTables: string[] = [];
  const scannedTables: Array<{ table: string; rowCount: number }> = [];

  for (const spec of TABLES) {
    const { data, error } = await sb.from(spec.table).select('*');
    if (error) {
      // Table may not exist yet or have different schema
      skippedTables.push(`${spec.table} (${error.code || error.message})`);
      continue;
    }

    const rows = (data || []) as Array<Record<string, unknown>>;
    scannedTables.push({ table: spec.table, rowCount: rows.length });

    for (const row of rows) {
      const rowId = row[spec.idColumn] as string | number;
      const rowUpdates: Record<string, unknown> = {};

      for (const col of Object.keys(row)) {
        if (col === spec.idColumn) continue;
        // Check all listed columns plus any string/json column containing old brand
        if (!spec.columns.includes(col) && typeof row[col] !== 'string' && typeof row[col] !== 'object') {
          continue;
        }
        const orig = row[col];
        if (orig === null || orig === undefined) continue;
        const next = transformValue(orig, col);
        if (JSON.stringify(orig) !== JSON.stringify(next)) {
          rowUpdates[col] = next;
          changes.push({
            table: spec.table,
            idColumn: spec.idColumn,
            rowId,
            column: col,
            oldValue: orig,
            newValue: next
          });
        }
      }

      if (Object.keys(rowUpdates).length > 0) {
        if (!backupRows[spec.table]) backupRows[spec.table] = [];
        backupRows[spec.table].push(row);
      }
    }
  }

  console.log('Scanned tables:');
  for (const t of scannedTables) {
    console.log(`  - ${t.table}: ${t.rowCount} rows`);
  }
  if (skippedTables.length > 0) {
    console.log('\nSkipped tables (not present in current schema):');
    for (const s of skippedTables) console.log(`  - ${s}`);
  }

  console.log(`\nPlanned field updates: ${changes.length}`);
  for (const c of changes) {
    console.log(
      `  [${c.table}] (${c.idColumn}=${c.rowId}) .${c.column}\n` +
        `    OLD: ${snippet(c.oldValue)}\n` +
        `    NEW: ${snippet(c.newValue)}`
    );
  }

  if (changes.length === 0) {
    console.log('\nNo database rows need updating.');
    return;
  }

  if (!APPLY) {
    console.log('\nDRY-RUN COMPLETE. No database rows were modified.');
    console.log('To create a backup and apply these updates, run:');
    console.log('  npm run brand:rename -- --apply\n');
    return;
  }

  // Save backup before applying
  const backupDir = path.resolve('supabase/backups');
  fs.mkdirSync(backupDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(backupDir, `brand-rename-backup-${stamp}.json`);
  fs.writeFileSync(backupPath, JSON.stringify(backupRows, null, 2), 'utf8');
  console.log(`\nBackup written to: ${backupPath}`);

  // Group changes by table + rowId and apply
  const grouped = new Map<string, { table: string; idColumn: string; rowId: string | number; patch: Record<string, unknown> }>();
  for (const c of changes) {
    const key = `${c.table}::${c.rowId}`;
    const entry = grouped.get(key) || { table: c.table, idColumn: c.idColumn, rowId: c.rowId, patch: {} };
    entry.patch[c.column] = c.newValue;
    grouped.set(key, entry);
  }

  let appliedRows = 0;
  for (const item of grouped.values()) {
    const { error } = await sb
      .from(item.table)
      .update(item.patch)
      .eq(item.idColumn, item.rowId);
    if (error) {
      console.error(`Failed updating ${item.table} (${item.idColumn}=${item.rowId}):`, error.message);
      process.exitCode = 1;
    } else {
      appliedRows++;
    }
  }

  console.log(`\n✓ Applied updates to ${appliedRows} row(s).`);
}

main().catch((err) => {
  console.error('Brand rename script failed:', err);
  process.exit(1);
});
