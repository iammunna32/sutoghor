import React, { useState } from 'react';
import { Link2, Mail, Send, Download, QrCode } from 'lucide-react';
import { type AdminSession, listOrders } from '../lib/adminDataService';
import {
  type ShortLinkRecord,
  type EmailTemplateRecord,
  listShortLinks,
  saveShortLink,
  buildUtmUrl,
  listSubscribers,
  toggleSubscriberStatus,
  listEmailTemplates,
  saveEmailTemplate,
  sendTestEmailTemplate
} from '../lib/operationsService';
import { exportCsv } from '../components/AdminDataTable';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
}

/* Lightweight deterministic SVG QR-style visual badge for short link download */
function downloadQrSvg(slug: string, fullUrl: string) {
  let hash = 0;
  for (let i = 0; i < fullUrl.length; i++) {
    hash = (hash * 31 + fullUrl.charCodeAt(i)) >>> 0;
  }
  const cells: string[] = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const bit = ((hash >> ((r * 9 + c) % 28)) & 1) === 1 || (r < 2 && c < 2) || (r < 2 && c > 6) || (r > 6 && c < 2);
      if (bit) cells.push(`<rect x="${20 + c * 16}" y="${20 + r * 16}" width="14" height="14" rx="2" fill="#1F2A5C"/>`);
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 184 212" width="368" height="424">
    <rect width="184" height="212" rx="16" fill="#FAF5EA" stroke="#E0A526" stroke-width="3"/>
    ${cells.join('')}
    <text x="92" y="192" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#B5472E">/go/${slug}</text>
  </svg>`;
  const blob = new Blob([svg], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sutoghor-qr-${slug}.svg`;
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminMarketingPage({ session, lang }: Props) {
  const [subTab, setSubTab] = useState<'links' | 'newsletter' | 'emails'>('links');
  const [links, setLinks] = useState<ShortLinkRecord[]>(listShortLinks);
  const [subscribers, setSubscribers] = useState(listSubscribers);
  const [templates, setTemplates] = useState<EmailTemplateRecord[]>(listEmailTemplates);
  const [linkForm, setLinkForm] = useState({
    slug: '',
    destinationPath: '/shop',
    utmSource: 'instagram',
    utmMedium: 'social',
    utmCampaign: 'festive_2026',
    utmContent: '',
    utmTerm: ''
  });
  const [toast, setToast] = useState('');

  const orders = listOrders(session);
  const notify = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(''), 3000);
  };

  const handleCreateLink = (e: React.FormEvent) => {
    e.preventDefault();
    const res = saveShortLink(session, linkForm);
    if (!res.ok) {
      notify(res.error || 'Could not create link.');
      return;
    }
    setLinkForm({ ...linkForm, slug: '' });
    setLinks(listShortLinks());
    notify(`Short link /go/${linkForm.slug} created.`);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">
          {lang === 'bn' ? 'লিঙ্ক, নিউজলেটার ও ইমেইল টেমপ্লেট' : 'Link Manager, Newsletter & Email Templates'}
        </h1>
        <p className="text-xs text-muted">Create /go/ vanity links with UTM builder & QR download, manage subscribers, and edit bilingual emails.</p>
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-secondary/15 border border-secondary text-secondary text-xs font-semibold">
          {toast}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'links', label: 'Vanity Links & UTM' },
          { id: 'newsletter', label: `Newsletter (${subscribers.length})` },
          { id: 'emails', label: 'Email Templates (6)' }
        ].map((tItem) => (
          <button
            key={tItem.id}
            type="button"
            onClick={() => setSubTab(tItem.id as typeof subTab)}
            className={`min-h-[38px] px-4 py-1.5 rounded-pill text-xs font-semibold border ${
              subTab === tItem.id ? 'bg-primary text-bg border-primary' : 'bg-bg border-line'
            }`}
          >
            {tItem.label}
          </button>
        ))}
      </div>

      {/* 1. LINK MANAGER & UTM BUILDER */}
      {subTab === 'links' && (
        <div className="space-y-5 text-xs">
          <form onSubmit={handleCreateLink} className="p-5 rounded-card bg-bg border border-line shadow-warm space-y-3">
            <h2 className="font-display text-base font-semibold text-primary flex items-center gap-1.5">
              <Link2 className="w-4 h-4 text-accent" /> Create Short Vanity URL (/go/...)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              <input
                type="text"
                required
                placeholder="Slug (e.g. boishakh)"
                value={linkForm.slug}
                onChange={(e) => setLinkForm({ ...linkForm, slug: e.target.value })}
                className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line font-mono"
              />
              <input
                type="text"
                required
                placeholder="Destination (/shop/sarees)"
                value={linkForm.destinationPath}
                onChange={(e) => setLinkForm({ ...linkForm, destinationPath: e.target.value })}
                className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line font-mono"
              />
              <input
                type="text"
                placeholder="utm_source (instagram)"
                value={linkForm.utmSource}
                onChange={(e) => setLinkForm({ ...linkForm, utmSource: e.target.value })}
                className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line"
              />
              <input
                type="text"
                placeholder="utm_medium (bio)"
                value={linkForm.utmMedium}
                onChange={(e) => setLinkForm({ ...linkForm, utmMedium: e.target.value })}
                className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line"
              />
              <input
                type="text"
                placeholder="utm_campaign"
                value={linkForm.utmCampaign}
                onChange={(e) => setLinkForm({ ...linkForm, utmCampaign: e.target.value })}
                className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line"
              />
              <button type="submit" className="btn-primary text-xs py-2 px-4 min-h-[40px]">
                Create Vanity Link
              </button>
            </div>
          </form>

          <div className="space-y-3">
            {links.map((lnk) => {
              const target = buildUtmUrl(lnk);
              const attributedOrders = orders.filter((o) => o.utmSource === lnk.utmSource);
              const revenue = attributedOrders.reduce((s, o) => s + o.total, 0);
              return (
                <div key={lnk.id} className="p-4 rounded-card bg-bg border border-line shadow-warm flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <a
                      href={`/go/${lnk.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-bold text-primary hover:text-accent text-sm"
                    >
                      /go/{lnk.slug}
                    </a>
                    <p className="text-muted truncate max-w-md">{target}</p>
                    <p className="font-semibold text-secondary">
                      Clicks: {lnk.clickCount} · Attributed Orders: {attributedOrders.length} · Revenue: ৳{revenue.toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadQrSvg(lnk.slug, `${window.location.origin}/go/${lnk.slug}`)}
                    className="px-3 py-1.5 rounded-pill bg-bg-alt border border-line font-semibold inline-flex items-center gap-1.5"
                  >
                    <QrCode className="w-3.5 h-3.5 text-primary" /> Download QR (SVG)
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. NEWSLETTER SUBSCRIBERS */}
      {subTab === 'newsletter' && (
        <section className="p-5 rounded-card bg-bg border border-line shadow-warm space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-primary">Launch List Subscribers</h2>
            <button
              type="button"
              onClick={() =>
                exportCsv(
                  'sutoghor-subscribers.csv',
                  ['email', 'first_name', 'status', 'created_at'],
                  subscribers.map((s) => [s.email, s.firstName, s.status, s.createdAt])
                )
              }
              className="px-3 py-1.5 rounded-pill border border-line bg-bg-alt font-semibold inline-flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
          </div>
          <div className="divide-y divide-line">
            {subscribers.map((s) => (
              <div key={s.id} className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-primary">{s.email}</p>
                  <p className="text-muted">{s.firstName || 'Subscriber'} · {s.status}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    toggleSubscriberStatus(session, s.id);
                    setSubscribers(listSubscribers());
                  }}
                  className="px-3 py-1 rounded-pill border border-line bg-bg-alt font-semibold"
                >
                  {s.status === 'subscribed' ? 'Unsubscribe' : 'Resubscribe'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. BILINGUAL EMAIL TEMPLATES */}
      {subTab === 'emails' && (
        <div className="space-y-4 text-xs">
          {templates.map((tpl, idx) => (
            <div key={tpl.key} className="p-4 rounded-card bg-bg border border-line shadow-warm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-primary flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-accent" /> {tpl.label}
                </h3>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await sendTestEmailTemplate(session, tpl);
                      notify(`Test email for "${tpl.label}" logged via email adapter.`);
                    }}
                    className="px-3 py-1 rounded-pill bg-bg-alt border border-line font-semibold inline-flex items-center gap-1"
                  >
                    <Send className="w-3 h-3" /> Test Send
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      saveEmailTemplate(session, tpl);
                      notify(`Saved "${tpl.label}" template.`);
                    }}
                    className="px-3 py-1 rounded-pill bg-primary text-bg font-semibold"
                  >
                    Save
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={tpl.subjectEn}
                  onChange={(e) => {
                    const next = [...templates];
                    next[idx] = { ...tpl, subjectEn: e.target.value };
                    setTemplates(next);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-bg-alt border border-line"
                  placeholder="English Subject"
                />
                <input
                  type="text"
                  value={tpl.subjectBn}
                  onChange={(e) => {
                    const next = [...templates];
                    next[idx] = { ...tpl, subjectBn: e.target.value };
                    setTemplates(next);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-bg-alt border border-line"
                  placeholder="বাংলা বিষয়"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
