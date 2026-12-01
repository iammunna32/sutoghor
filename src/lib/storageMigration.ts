/**
 * One-time migration from legacy `tanabona_*` localStorage/sessionStorage keys
 * to `sutoghor_*` so existing carts, wishlists, language preferences, admin sessions,
 * and CMS/product caches transfer seamlessly without breaking.
 */
const OLD_PREFIX = 'tanabona_';
const NEW_PREFIX = 'sutoghor_';
const MIGRATION_FLAG = 'sutoghor_storage_migrated_v1';

function migrateStore(storage: Storage | undefined): void {
  if (!storage) return;
  try {
    const keysToMigrate: string[] = [];
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i);
      if (k && k.startsWith(OLD_PREFIX)) {
        keysToMigrate.push(k);
      }
    }
    for (const oldKey of keysToMigrate) {
      const newKey = NEW_PREFIX + oldKey.slice(OLD_PREFIX.length);
      const val = storage.getItem(oldKey);
      if (val !== null && storage.getItem(newKey) === null) {
        storage.setItem(newKey, val);
      }
      storage.removeItem(oldKey);
    }
  } catch {
    // Ignore storage access errors in private browsing or SSR/Node tests
  }
}

export function migrateLegacyStorageKeys(): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.localStorage?.getItem(MIGRATION_FLAG) === '1') return;
    migrateStore(window.localStorage);
    migrateStore(window.sessionStorage);
    window.localStorage?.setItem(MIGRATION_FLAG, '1');
  } catch {
    // Ignore storage errors
  }
}
