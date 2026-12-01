import React, { useMemo, useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  ExternalLink,
  History,
  RotateCcw,
  Save,
  Upload,
  Download,
  Palette,
  Plus,
  CheckCircle2,
  X
} from 'lucide-react';
import {
  type HomepageCmsConfig,
  type ThemeTokensConfig,
  DEFAULT_THEME_TOKENS
} from '../../lib/cmsPublicBridge';
import {
  type AdminSession
} from '../lib/adminDataService';
import {
  type NavLinkItem,
  type CmsPageRecord,
  type CmsBlock,
  getHomepageDraft,
  saveHomepageDraft,
  publishHomepage,
  getThemeDraft,
  publishThemeTokens,
  listContentVersions,
  rollbackContentVersion,
  listNavigationLinks,
  saveNavigationLinks,
  listCmsPages,
  saveCmsPage,
  listAllTranslations,
  saveTranslationOverride,
  importTranslationsCsv
} from '../lib/cmsService';
import { hasPermission } from '../lib/permissions';
import { exportCsv } from '../components/AdminDataTable';
import { LookbookSceneIllustration } from '../../components/Illustrations';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
}

type ContentSubTab = 'homepage' | 'navigation' | 'pages' | 'translations' | 'theme';

export function AdminContentPage({ session, lang }: Props) {
  const [subTab, setSubTab] = useState<ContentSubTab>('homepage');
  const [homepage, setHomepage] = useState<HomepageCmsConfig>(getHomepageDraft);
  const [theme, setTheme] = useState<ThemeTokensConfig>(getThemeDraft);
  const [navLinks, setNavLinks] = useState<NavLinkItem[]>(listNavigationLinks);
  const [pages, setPages] = useState<CmsPageRecord[]>(listCmsPages);
  const [editingPage, setEditingPage] = useState<CmsPageRecord | null>(null);
  const [transRows, setTransRows] = useState(listAllTranslations);
  const [transSearch, setTransSearch] = useState('');
  const [missingBnOnly, setMissingBnOnly] = useState(false);
  const [selectedHotspotIdx, setSelectedHotspotIdx] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [toast, setToast] = useState('');

  if (!hasPermission(session.role, 'content.write')) {
    return (
      <div className="p-6 rounded-card bg-accent/10 border border-accent/30 text-accent text-sm font-semibold">
        403 Forbidden — Content Editor, Manager, or Owner role is required to edit website content.
      </div>
    );
  }

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= homepage.sections.length) return;
    const next = [...homepage.sections];
    [next[idx], next[target]] = [next[target], next[idx]];
    setHomepage({ ...homepage, sections: next });
  };

  const handleSaveDraft = () => {
    const res = saveHomepageDraft(session, homepage);
    if (res.ok) notify('Draft saved. Click "Live Preview" to inspect unpublished changes.');
  };

  const handlePublish = async () => {
    const res = await publishHomepage(session, homepage);
    if (res.ok) notify('Published live to storefront & version snapshot recorded.');
  };

  const handleHotspotImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    const next = [...homepage.styledHotspots];
    if (next[selectedHotspotIdx]) {
      next[selectedHotspotIdx] = {
        ...next[selectedHotspotIdx],
        x: Math.max(8, Math.min(92, x)),
        y: Math.max(8, Math.min(88, y))
      };
      setHomepage({ ...homepage, styledHotspots: next });
    }
  };

  const filteredTranslations = useMemo(() => {
    const q = transSearch.trim().toLowerCase();
    return transRows.filter((row) => {
      if (missingBnOnly && row.bn.trim().length > 0) return false;
      if (!q) return true;
      return (
        row.key.toLowerCase().includes(q) ||
        row.en.toLowerCase().includes(q) ||
        row.bn.includes(q)
      );
    });
  }, [transRows, transSearch, missingBnOnly]);

  const versions = listContentVersions();

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-primary">
            {lang === 'bn' ? 'ওয়েবসাইট কনটেন্ট স্টুডিও' : 'Website Content Studio'}
          </h1>
          <p className="text-xs text-muted">
            Edit homepage sections, hero media, hotspots, navigation, pages, translations, and theme tokens with draft preview & rollback.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="min-h-[38px] px-3 py-1.5 rounded-pill border border-line bg-bg text-xs font-semibold text-primary inline-flex items-center gap-1.5"
          >
            <History className="w-3.5 h-3.5" />
            <span>History ({versions.length})</span>
          </button>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="min-h-[38px] px-3.5 py-1.5 rounded-pill border border-line bg-bg-alt text-xs font-semibold text-primary inline-flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Draft</span>
          </button>
          <a
            href="/?preview=draft"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSaveDraft}
            className="min-h-[38px] px-3.5 py-1.5 rounded-pill border border-primary bg-bg text-xs font-semibold text-primary inline-flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Preview</span>
          </a>
          <button
            type="button"
            onClick={handlePublish}
            className="btn-primary text-xs py-2 px-4 min-h-[38px]"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Publish</span>
          </button>
        </div>
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-secondary/15 border border-secondary text-secondary text-xs font-semibold">
          {toast}
        </div>
      )}

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-line pb-3">
        {(
          [
            { id: 'homepage', label: 'Homepage Builder' },
            { id: 'navigation', label: 'Navigation' },
            { id: 'pages', label: 'Pages & Blocks' },
            { id: 'translations', label: 'Translations' },
            { id: 'theme', label: 'Theme Tokens' }
          ] as Array<{ id: ContentSubTab; label: string }>
        ).map((tItem) => (
          <button
            key={tItem.id}
            type="button"
            onClick={() => setSubTab(tItem.id)}
            className={`min-h-[38px] px-4 py-1.5 rounded-pill text-xs font-semibold border transition-colors ${
              subTab === tItem.id
                ? 'bg-primary text-bg border-primary'
                : 'bg-bg border-line text-ink hover:border-primary'
            }`}
          >
            {tItem.label}
          </button>
        ))}
      </div>

      {/* 1. HOMEPAGE BUILDER */}
      {subTab === 'homepage' && (
        <div className="space-y-6 text-xs sm:text-sm">
          {/* Section Order & Visibility */}
          <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-3">
            <h2 className="font-display text-base font-semibold text-primary">
              Homepage Sections (Reorder & Show/Hide)
            </h2>
            <div className="space-y-2">
              {homepage.sections.map((sec, idx) => (
                <div
                  key={sec.id}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                    sec.visible ? 'bg-bg-alt/50 border-line' : 'bg-bg border-line/60 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => moveSection(idx, -1)}
                      aria-label={`Move ${sec.labelEn} up`}
                      className="p-1.5 rounded bg-bg border border-line"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSection(idx, 1)}
                      aria-label={`Move ${sec.labelEn} down`}
                      className="p-1.5 rounded bg-bg border border-line"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <div>
                      <span className="font-semibold text-primary">{sec.labelEn}</span>
                      <span className="text-muted ml-2">· {sec.labelBn}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...homepage.sections];
                      next[idx] = { ...sec, visible: !sec.visible };
                      setHomepage({ ...homepage, sections: next });
                    }}
                    className={`min-h-[34px] px-3 py-1 rounded-pill text-xs font-semibold inline-flex items-center gap-1.5 border ${
                      sec.visible
                        ? 'bg-secondary/15 text-secondary border-secondary/30'
                        : 'bg-bg-alt text-muted border-line'
                    }`}
                  >
                    {sec.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{sec.visible ? 'Visible' : 'Hidden'}</span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Hero Copy & Background Media (Illustration / Video) */}
          <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-4">
            <h2 className="font-display text-base font-semibold text-primary">
              Hero Content & Ambient Video Settings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-primary mb-1">Bangla Headline</label>
                <input
                  type="text"
                  value={homepage.hero.headlineBn}
                  onChange={(e) =>
                    setHomepage({ ...homepage, hero: { ...homepage.hero, headlineBn: e.target.value } })
                  }
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">English Tagline</label>
                <input
                  type="text"
                  value={homepage.hero.headlineEn}
                  onChange={(e) =>
                    setHomepage({ ...homepage, hero: { ...homepage.hero, headlineEn: e.target.value } })
                  }
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">Subhead (Bangla)</label>
                <textarea
                  rows={2}
                  value={homepage.hero.subheadBn}
                  onChange={(e) =>
                    setHomepage({ ...homepage, hero: { ...homepage.hero, subheadBn: e.target.value } })
                  }
                  className="w-full p-2.5 rounded-xl bg-bg-alt border border-line text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">Subhead (English)</label>
                <textarea
                  rows={2}
                  value={homepage.hero.subheadEn}
                  onChange={(e) =>
                    setHomepage({ ...homepage, hero: { ...homepage.hero, subheadEn: e.target.value } })
                  }
                  className="w-full p-2.5 rounded-xl bg-bg-alt border border-line text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">Background Mode</label>
                <select
                  value={homepage.hero.bgMode}
                  onChange={(e) =>
                    setHomepage({
                      ...homepage,
                      hero: { ...homepage.hero, bgMode: e.target.value as 'illustration' | 'video' }
                    })
                  }
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                >
                  <option value="illustration">Illustration (Default · Fastest LCP)</option>
                  <option value="video">Ambient Loom Video (MP4 / WebM)</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">Video URL (from Media Library)</label>
                <input
                  type="text"
                  value={homepage.hero.videoSrc || ''}
                  onChange={(e) =>
                    setHomepage({ ...homepage, hero: { ...homepage.hero, videoSrc: e.target.value || null } })
                  }
                  placeholder="/media/hero-loom.mp4"
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                />
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-muted">
              <input
                type="checkbox"
                checked={homepage.hero.enableOnMobile}
                onChange={(e) =>
                  setHomepage({ ...homepage, hero: { ...homepage.hero, enableOnMobile: e.target.checked } })
                }
                className="accent-primary"
              />
              <span>Enable hero video on mobile (off by default to protect 4G performance)</span>
            </label>
          </section>

          {/* Festival Edit & Styled-by-You Visual Hotspot Placer */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-3">
              <h2 className="font-display text-base font-semibold text-primary">Festival Edit Countdown</h2>
              <div>
                <label className="block font-semibold text-primary mb-1">Countdown Target (ISO Date)</label>
                <input
                  type="text"
                  value={homepage.festivalEdit.countdownTarget}
                  onChange={(e) =>
                    setHomepage({
                      ...homepage,
                      festivalEdit: { ...homepage.festivalEdit, countdownTarget: e.target.value }
                    })
                  }
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line font-mono text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">Limited Edition Quantity</label>
                <input
                  type="number"
                  min={5}
                  max={500}
                  value={homepage.festivalEdit.editionQty}
                  onChange={(e) =>
                    setHomepage({
                      ...homepage,
                      festivalEdit: { ...homepage.festivalEdit, editionQty: Number(e.target.value) }
                    })
                  }
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                />
              </div>
            </section>

            <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-3">
              <h2 className="font-display text-base font-semibold text-primary">
                Styled by You · Click Image to Place Hotspots
              </h2>
              <div className="flex gap-2">
                {homepage.styledHotspots.map((hs, i) => (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => setSelectedHotspotIdx(i)}
                    className={`px-3 py-1 rounded-pill text-xs font-semibold border ${
                      selectedHotspotIdx === i ? 'bg-primary text-bg border-primary' : 'bg-bg-alt border-line'
                    }`}
                  >
                    Dot {i + 1} ({hs.x}%, {hs.y}%)
                  </button>
                ))}
              </div>
              <div
                onClick={handleHotspotImageClick}
                className="relative w-56 h-56 mx-auto rounded-2xl overflow-hidden border border-line cursor-crosshair bg-primary"
                title="Click anywhere to move selected hotspot"
              >
                <LookbookSceneIllustration sceneType="stole-wearer" bgColor="#F0E6D2" className="w-full h-full object-cover" />
                {homepage.styledHotspots.map((hs, i) => (
                  <span
                    key={hs.id}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-bg flex items-center justify-center text-[10px] font-bold ${
                      i === selectedHotspotIdx ? 'bg-accent text-white scale-110' : 'bg-highlight text-ink'
                    }`}
                  >
                    {i + 1}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* 2. NAVIGATION EDITOR */}
      {subTab === 'navigation' && (
        <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-4 text-xs sm:text-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-primary">Header & Footer Navigation Links</h2>
            <button
              type="button"
              onClick={() => {
                saveNavigationLinks(session, navLinks);
                notify('Navigation links saved.');
              }}
              className="btn-primary text-xs py-2 px-4 min-h-[38px]"
            >
              Save Navigation
            </button>
          </div>
          <div className="space-y-2">
            {navLinks.map((lnk, idx) => (
              <div key={lnk.id} className="grid grid-cols-1 sm:grid-cols-4 gap-2 p-3 rounded-xl bg-bg-alt/60 border border-line">
                <input
                  type="text"
                  value={lnk.labelEn}
                  onChange={(e) => {
                    const next = [...navLinks];
                    next[idx] = { ...lnk, labelEn: e.target.value };
                    setNavLinks(next);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-bg border border-line"
                  placeholder="English label"
                />
                <input
                  type="text"
                  value={lnk.labelBn}
                  onChange={(e) => {
                    const next = [...navLinks];
                    next[idx] = { ...lnk, labelBn: e.target.value };
                    setNavLinks(next);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-bg border border-line"
                  placeholder="বাংলা নাম"
                />
                <input
                  type="text"
                  value={lnk.href}
                  onChange={(e) => {
                    const next = [...navLinks];
                    next[idx] = { ...lnk, href: e.target.value };
                    setNavLinks(next);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-bg border border-line font-mono text-xs"
                  placeholder="/shop"
                />
                <div className="flex items-center justify-end gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (idx === 0) return;
                      const next = [...navLinks];
                      [next[idx], next[idx - 1]] = [next[idx - 1], next[idx]];
                      setNavLinks(next);
                    }}
                    className="p-1.5 rounded bg-bg border border-line"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setNavLinks(navLinks.filter((x) => x.id !== lnk.id))}
                    className="p-1.5 rounded bg-bg border border-line text-accent"
                    aria-label="Remove link"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. PAGES & BLOCK BUILDER */}
      {subTab === 'pages' && (
        <section className="space-y-4 text-xs sm:text-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-primary">Custom Pages (/p/:slug)</h2>
            <button
              type="button"
              onClick={() =>
                setEditingPage({
                  id: '',
                  slug: 'new-heritage-page',
                  titleEn: 'New Page',
                  titleBn: 'নতুন পাতা',
                  seoTitleEn: '',
                  seoTitleBn: '',
                  seoDescEn: '',
                  seoDescBn: '',
                  blocks: [
                    {
                      id: `blk_${Date.now()}`,
                      type: 'heading',
                      headingEn: 'Section Heading',
                      headingBn: 'শিরোনাম'
                    }
                  ],
                  status: 'published',
                  updatedAt: new Date().toISOString()
                })
              }
              className="btn-primary text-xs py-2 px-4 min-h-[38px]"
            >
              <Plus className="w-4 h-4" />
              <span>Create Page</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pages.map((pg) => (
              <div key={pg.id} className="p-4 rounded-card bg-bg border border-line shadow-warm flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-primary">{pg.titleEn} · {pg.titleBn}</p>
                  <p className="text-xs text-muted font-mono">/p/{pg.slug} · {pg.status}</p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`/p/${pg.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-secondary underline"
                  >
                    Open
                  </a>
                  <button
                    type="button"
                    onClick={() => setEditingPage(pg)}
                    className="px-3 py-1 rounded-pill bg-bg-alt border border-line text-xs font-semibold"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>

          {editingPage && (
            <div className="p-5 rounded-card bg-bg border border-primary/40 shadow-warm-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-primary">Edit Page: /p/{editingPage.slug}</h3>
                <button type="button" onClick={() => setEditingPage(null)}><X className="w-4 h-4" /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={editingPage.titleEn}
                  onChange={(e) => setEditingPage({ ...editingPage, titleEn: e.target.value })}
                  placeholder="Title (EN)"
                  className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line"
                />
                <input
                  type="text"
                  value={editingPage.titleBn}
                  onChange={(e) => setEditingPage({ ...editingPage, titleBn: e.target.value })}
                  placeholder="শিরোনাম (বাংলা)"
                  className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line"
                />
                <input
                  type="text"
                  value={editingPage.slug}
                  onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })}
                  placeholder="url-slug"
                  className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line font-mono"
                />
              </div>

              <div className="space-y-2">
                {editingPage.blocks.map((blk, i) => (
                  <div key={blk.id} className="p-3 rounded-xl bg-bg-alt/60 border border-line space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase text-accent">{blk.type} block</span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingPage({
                            ...editingPage,
                            blocks: editingPage.blocks.filter((_, idx) => idx !== i)
                          })
                        }
                        className="text-xs text-accent"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={blk.headingEn || blk.bodyEn || ''}
                        onChange={(e) => {
                          const next = [...editingPage.blocks];
                          next[i] =
                            blk.type === 'heading'
                              ? { ...blk, headingEn: e.target.value }
                              : { ...blk, bodyEn: e.target.value };
                          setEditingPage({ ...editingPage, blocks: next });
                        }}
                        placeholder="English content"
                        className="px-2.5 py-1.5 rounded-lg bg-bg border border-line text-xs"
                      />
                      <input
                        type="text"
                        value={blk.headingBn || blk.bodyBn || ''}
                        onChange={(e) => {
                          const next = [...editingPage.blocks];
                          next[i] =
                            blk.type === 'heading'
                              ? { ...blk, headingBn: e.target.value }
                              : { ...blk, bodyBn: e.target.value };
                          setEditingPage({ ...editingPage, blocks: next });
                        }}
                        placeholder="বাংলা কনটেন্ট"
                        className="px-2.5 py-1.5 rounded-lg bg-bg border border-line text-xs"
                      />
                    </div>
                  </div>
                ))}
                <div className="flex flex-wrap gap-2">
                  {(['heading', 'rich_text', 'button'] as CmsBlock['type'][]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() =>
                        setEditingPage({
                          ...editingPage,
                          blocks: [...editingPage.blocks, { id: `blk_${Date.now()}`, type }]
                        })
                      }
                      className="px-3 py-1 rounded-pill bg-bg-alt border border-line text-xs font-semibold"
                    >
                      + Add {type}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const res = saveCmsPage(session, editingPage);
                  if (res.ok) {
                    setPages(listCmsPages());
                    setEditingPage(null);
                    notify('Custom page saved & published.');
                  } else {
                    notify(res.error || 'Could not save page.');
                  }
                }}
                className="btn-primary text-xs py-2 px-5 min-h-[40px]"
              >
                Save & Publish Page
              </button>
            </div>
          )}
        </section>
      )}

      {/* 4. TRANSLATIONS MANAGER */}
      {subTab === 'translations' && (
        <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-4 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <input
                type="search"
                value={transSearch}
                onChange={(e) => setTransSearch(e.target.value)}
                placeholder="Search translation keys or text..."
                className="min-h-[40px] px-3.5 rounded-pill bg-bg-alt border border-line flex-1 max-w-sm"
              />
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <input
                  type="checkbox"
                  checked={missingBnOnly}
                  onChange={(e) => setMissingBnOnly(e.target.checked)}
                  className="accent-primary"
                />
                <span>Missing Bangla only</span>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  exportCsv(
                    'sutoghor-translations.csv',
                    ['key', 'en', 'bn'],
                    transRows.map((r) => [r.key, r.en, r.bn])
                  )
                }
                className="min-h-[36px] px-3 py-1 rounded-pill border border-line bg-bg-alt text-xs font-semibold inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
              <label className="min-h-[36px] px-3 py-1 rounded-pill border border-line bg-bg-alt text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Import CSV
                <input
                  type="file"
                  accept=".csv,text/csv"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const text = await file.text();
                    const res = importTranslationsCsv(session, text);
                    if (res.ok) {
                      setTransRows(listAllTranslations());
                      notify(`Imported ${res.count} translation overrides.`);
                    }
                  }}
                />
              </label>
            </div>
          </div>

          <div className="max-h-[420px] overflow-y-auto border border-line rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="sticky top-0 bg-bg-alt border-b border-line">
                <tr>
                  <th className="p-2.5 w-1/4">Key</th>
                  <th className="p-2.5">English</th>
                  <th className="p-2.5">বাংলা (Bangla)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredTranslations.slice(0, 50).map((row) => (
                  <tr key={row.key}>
                    <td className="p-2.5 font-mono text-[11px] text-muted break-all">{row.key}</td>
                    <td className="p-2">
                      <input
                        type="text"
                        defaultValue={row.en}
                        onBlur={(e) => {
                          if (e.target.value !== row.en) {
                            saveTranslationOverride(session, row.key, e.target.value, row.bn);
                            setTransRows(listAllTranslations());
                            notify(`Saved ${row.key}`);
                          }
                        }}
                        className="w-full px-2 py-1 rounded bg-bg-alt/60 border border-line"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="text"
                        defaultValue={row.bn}
                        onBlur={(e) => {
                          if (e.target.value !== row.bn) {
                            saveTranslationOverride(session, row.key, row.en, e.target.value);
                            setTransRows(listAllTranslations());
                            notify(`Saved ${row.key}`);
                          }
                        }}
                        className="w-full px-2 py-1 rounded bg-bg-alt/60 border border-line"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 5. SAFE THEME TOKENS */}
      {subTab === 'theme' && (
        <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-5 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-semibold text-primary flex items-center gap-2">
                <Palette className="w-4 h-4 text-accent" />
                <span>Safe Brand Theme Controls</span>
              </h2>
              <p className="text-xs text-muted">Only validated hex color tokens and button radius are editable (no arbitrary CSS or scripts).</p>
            </div>
            <button
              type="button"
              onClick={async () => {
                setTheme(DEFAULT_THEME_TOKENS);
                await publishThemeTokens(session, DEFAULT_THEME_TOKENS);
                notify('Theme reset to Suto Ghor defaults.');
              }}
              className="btn-secondary text-xs py-1.5 px-4 min-h-[38px]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset to Default
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {(
              [
                { key: 'bg', label: 'Canvas (--bg)' },
                { key: 'bgAlt', label: 'Warm Sand (--bg-alt)' },
                { key: 'primary', label: 'Indigo (--primary)' },
                { key: 'accent', label: 'Madder Terracotta (--accent)' },
                { key: 'highlight', label: 'Turmeric (--highlight)' },
                { key: 'secondary', label: 'Leaf Green (--secondary)' }
              ] as const
            ).map((tok) => (
              <label key={tok.key} className="p-3 rounded-xl bg-bg-alt/60 border border-line flex items-center justify-between gap-2">
                <span className="font-semibold text-primary text-xs">{tok.label}</span>
                <input
                  type="color"
                  value={theme[tok.key]}
                  onChange={(e) => setTheme({ ...theme, [tok.key]: e.target.value })}
                  className="w-10 h-8 rounded cursor-pointer border border-line"
                />
              </label>
            ))}
          </div>

          <button
            type="button"
            onClick={async () => {
              const res = await publishThemeTokens(session, theme);
              if (res.ok) notify('Theme tokens published live.');
              else notify(res.error || 'Invalid theme tokens.');
            }}
            className="btn-primary text-xs py-2 px-5 min-h-[40px]"
          >
            Publish Theme Tokens
          </button>
        </section>
      )}

      {/* Version History Drawer with One-Click Rollback */}
      {historyOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-ink/50" onClick={() => setHistoryOpen(false)} />
          <div className="relative z-10 w-full max-w-md bg-bg h-full p-5 overflow-y-auto shadow-warm-lg space-y-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h2 className="font-display text-lg font-bold text-primary">Version History</h2>
              <button type="button" onClick={() => setHistoryOpen(false)} aria-label="Close"><X className="w-5 h-5" /></button>
            </div>
            {versions.length === 0 ? (
              <p className="text-xs text-muted">No published snapshots yet. Click Publish to record version 1.</p>
            ) : (
              <ul className="space-y-2.5 text-xs">
                {versions.map((v) => (
                  <li key={v.id} className="p-3 rounded-xl bg-bg-alt border border-line flex items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-primary">
                        {v.contentKey} · v{v.versionNumber}
                      </p>
                      <p className="text-muted">by @{v.actorUsername} · {new Date(v.createdAt).toLocaleString()}</p>
                      <p className="text-[11px] text-muted">{v.note}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await rollbackContentVersion(session, v.id);
                        setHomepage(getHomepageDraft());
                        setTheme(getThemeDraft());
                        setHistoryOpen(false);
                        notify(`Rolled back ${v.contentKey} to v${v.versionNumber}.`);
                      }}
                      className="px-3 py-1.5 rounded-pill bg-primary text-bg font-semibold shrink-0"
                    >
                      Rollback
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
