import { describe, it, expect, beforeEach } from 'vitest';
import {
  getHomepageDraft,
  saveHomepageDraft,
  publishHomepage,
  listContentVersions,
  rollbackContentVersion,
  publishThemeTokens,
  importTranslationsCsv,
  listAllTranslations,
  themeTokensSchema
} from '../src/admin/lib/cmsService';
import { DEFAULT_HOMEPAGE_CMS, DEFAULT_THEME_TOKENS } from '../src/lib/cmsPublicBridge';
import type { AdminSession } from '../src/admin/lib/adminDataService';

const editorSession: AdminSession = {
  userId: 'u-editor',
  username: 'editor1',
  fullName: 'Editor One',
  role: 'content_editor',
  preferredLang: 'bn',
  isActive: true,
  mustChangePassword: false,
  totpEnabled: false,
  lastActivityAt: Date.now()
};

const orderHandlerSession: AdminSession = {
  ...editorSession,
  userId: 'u-order',
  username: 'orders1',
  role: 'order_handler'
};

describe('Phase 2: CMS Draft, Publish, Version History & RBAC', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    Object.defineProperty(globalThis, 'localStorage', {
      value: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => { store.set(k, String(v)); },
        removeItem: (k: string) => { store.delete(k); },
        clear: () => { store.clear(); }
      },
      configurable: true
    });
  });

  it('blocks lower-role order_handler with 403 and allows content_editor with 200', async () => {
    const denied = saveHomepageDraft(orderHandlerSession, DEFAULT_HOMEPAGE_CMS);
    expect(denied.ok).toBe(false);
    expect(denied.status).toBe(403);

    const allowed = saveHomepageDraft(editorSession, DEFAULT_HOMEPAGE_CMS);
    expect(allowed.ok).toBe(true);
  });

  it('publishes homepage changes, records versions, and rolls back in one click', async () => {
    const v1 = {
      ...DEFAULT_HOMEPAGE_CMS,
      hero: { ...DEFAULT_HOMEPAGE_CMS.hero, headlineEn: 'Version One Headline' }
    };
    const v2 = {
      ...DEFAULT_HOMEPAGE_CMS,
      hero: { ...DEFAULT_HOMEPAGE_CMS.hero, headlineEn: 'Version Two Headline' }
    };

    await publishHomepage(editorSession, v1, 'Initial publish');
    await publishHomepage(editorSession, v2, 'Second publish');

    const versions = listContentVersions('homepage');
    expect(versions.length).toBe(2);
    expect(getHomepageDraft().hero.headlineEn).toBe('Version Two Headline');

    // Roll back to v1
    const v1Record = versions.find((v) => v.versionNumber === 1)!;
    const rb = await rollbackContentVersion(editorSession, v1Record.id);
    expect(rb.ok).toBe(true);
    expect(getHomepageDraft().hero.headlineEn).toBe('Version One Headline');
  });

  it('validates safe theme tokens strictly (rejects arbitrary CSS/scripts)', async () => {
    expect(themeTokensSchema.safeParse(DEFAULT_THEME_TOKENS).success).toBe(true);
    expect(
      themeTokensSchema.safeParse({
        ...DEFAULT_THEME_TOKENS,
        primary: 'red; background:url(javascript:alert(1))'
      }).success
    ).toBe(false);

    const res = await publishThemeTokens(editorSession, {
      ...DEFAULT_THEME_TOKENS,
      accent: 'not-a-hex'
    });
    expect(res.ok).toBe(false);
    expect(res.status).toBe(400);
  });

  it('imports bilingual translation overrides from CSV', () => {
    const csv = 'key,en,bn\nbrandTaglineEn,Handcrafted in Bangladesh,বাংলাদেশে হাতে বোনা';
    const res = importTranslationsCsv(editorSession, csv);
    expect(res.ok).toBe(true);
    expect(res.count).toBe(1);

    const row = listAllTranslations().find((r) => r.key === 'brandTaglineEn');
    expect(row?.en).toBe('Handcrafted in Bangladesh');
    expect(row?.bn).toBe('বাংলাদেশে হাতে বোনা');
  });
});
