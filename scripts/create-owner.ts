/**
 * One-time CLI script to create the first Suto Ghor Owner account in Supabase.
 * Usage: npm run admin:create-owner
 *
 * Security:
 * - Prompts interactively for username & strong password (min 10 chars, upper+lower+digit).
 * - Never hardcodes or prints default credentials.
 * - Uses SUPABASE_SERVICE_ROLE_KEY strictly on the CLI/server side.
 */
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { createClient } from '@supabase/supabase-js';
import { strongPasswordSchema, usernameSchema } from '../src/admin/lib/schemas';

async function main() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    console.error(
      'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment. Copy .env.example to .env and fill in your Supabase keys.'
    );
    process.exit(1);
  }

  const rl = readline.createInterface({ input, output });
  try {
    console.log('\n=== Suto Ghor First-Time Owner Setup ===\n');
    const rawUsername = (await rl.question('Owner username (3-32 chars, a-z 0-9 _ . -): ')).trim();
    const userCheck = usernameSchema.safeParse(rawUsername);
    if (!userCheck.success) {
      console.error('Invalid username:', userCheck.error.issues[0]?.message);
      process.exit(1);
    }

    const fullName = (await rl.question('Owner full name: ')).trim();
    if (fullName.length < 2) {
      console.error('Full name must be at least 2 characters.');
      process.exit(1);
    }

    const password = await rl.question('Strong password (min 10 chars, upper, lower, number): ');
    const passCheck = strongPasswordSchema.safeParse(password);
    if (!passCheck.success) {
      console.error('Weak password:', passCheck.error.issues[0]?.message);
      process.exit(1);
    }

    const confirm = await rl.question('Confirm password: ');
    if (confirm !== password) {
      console.error('Passwords do not match.');
      process.exit(1);
    }

    const username = userCheck.data.toLowerCase();
    const internalEmail = `${username}@staff.sutoghor.internal`;

    const supabase = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });

    const { data: created, error: authErr } = await supabase.auth.admin.createUser({
      email: internalEmail,
      password,
      email_confirm: true
    });

    if (authErr || !created.user) {
      console.error('Failed to create auth user:', authErr?.message);
      process.exit(1);
    }

    const { error: profileErr } = await supabase.from('staff_profiles').insert({
      id: created.user.id,
      username,
      internal_email: internalEmail,
      full_name: fullName,
      role: 'owner',
      preferred_lang: 'bn',
      is_active: true,
      must_change_password: false
    });

    if (profileErr) {
      console.error('Failed to insert staff profile:', profileErr.message);
      process.exit(1);
    }

    console.log(`\n✓ Owner account "${username}" created successfully.`);
    console.log('You can now sign in at /admin using your username and password.\n');
  } finally {
    rl.close();
  }
}

main().catch((err) => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
