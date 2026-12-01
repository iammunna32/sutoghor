import React, { useEffect, useState } from 'react';
import { Save, ShieldAlert, KeyRound, LogOut, Smartphone } from 'lucide-react';
import {
  type AdminSession,
  type StoreSettings,
  getStoreSettings,
  syncStoreSettingsFromSupabase,
  saveStoreSettings,
  changeOwnPassword,
  logoutAdmin
} from '../lib/adminDataService';
import { hasPermission } from '../lib/permissions';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
  onLogout: () => void;
}

export function AdminSettingsPage({ session, lang, onLogout }: Props) {
  const [settings, setSettings] = useState<StoreSettings>(getStoreSettings);
  const [newPassword, setNewPassword] = useState('');
  const [totpEnabled, setTotpEnabled] = useState(session.totpEnabled);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    syncStoreSettingsFromSupabase().then((fresh) => {
      if (active) setSettings(fresh);
    });
    return () => {
      active = false;
    };
  }, []);

  const canBasic = hasPermission(session.role, 'settings.basic');
  const canDanger = hasPermission(session.role, 'settings.danger_zone');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const res = saveStoreSettings(session, settings);
    if (!res.ok) {
      setMsg({ type: 'err', text: res.error || 'Could not save settings.' });
      return;
    }
    setMsg({ type: 'ok', text: lang === 'bn' ? 'সেটিংস সংরক্ষিত হয়েছে।' : 'Store settings saved.' });
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await changeOwnPassword(session, newPassword);
    if (!res.ok) {
      setMsg({ type: 'err', text: res.error || 'Weak password.' });
      return;
    }
    setNewPassword('');
    setMsg({ type: 'ok', text: 'Your password has been updated.' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">
          {lang === 'bn' ? 'স্টোর সেটিংস ও অ্যাকাউন্ট' : 'Settings & My Account'}
        </h1>
        <p className="text-xs text-muted">
          Store identity, checkout switch, payment providers, bilingual policies, and account security.
        </p>
      </div>

      {msg && (
        <div
          className={`p-3 rounded-xl text-xs font-semibold border ${
            msg.type === 'err'
              ? 'bg-accent/15 text-accent border-accent/30'
              : 'bg-secondary/15 text-secondary border-secondary/30'
          }`}
        >
          {msg.text}
        </div>
      )}

      {canBasic && (
        <form onSubmit={handleSave} className="space-y-5 text-xs sm:text-sm">
          {/* Store Details */}
          <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-4">
            <h2 className="font-display text-base font-semibold text-primary">Store Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-primary mb-1">Store Name (EN)</label>
                <input
                  type="text"
                  value={settings.storeNameEn}
                  onChange={(e) => setSettings({ ...settings, storeNameEn: e.target.value })}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">দোকানের নাম (বাংলা)</label>
                <input
                  type="text"
                  value={settings.storeNameBn}
                  onChange={(e) => setSettings({ ...settings, storeNameBn: e.target.value })}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">Store Phone</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">Notification Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">Order Number Prefix</label>
                <input
                  type="text"
                  value={settings.orderNumberPrefix}
                  onChange={(e) => setSettings({ ...settings, orderNumberPrefix: e.target.value })}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">Inactivity Session Timeout (Hours)</label>
                <input
                  type="number"
                  min={1}
                  max={72}
                  value={settings.sessionTimeoutHours}
                  onChange={(e) => setSettings({ ...settings, sessionTimeoutHours: Number(e.target.value) })}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                />
              </div>
            </div>
          </section>

          {/* Payment Methods (COD enabled; online gateways disabled "not connected yet") */}
          <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-3">
            <h2 className="font-display text-base font-semibold text-primary">Payment Methods</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-secondary/10 border border-secondary/30 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-primary">Cash on Delivery (COD)</p>
                  <p className="text-[11px] text-secondary">Enabled by default</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-pill bg-secondary text-white text-[11px] font-semibold">Active</span>
              </div>
              {(['bkash', 'nagad', 'card'] as const).map((key) => (
                <div key={key} className="p-3.5 rounded-xl bg-bg-alt/70 border border-line flex items-center justify-between opacity-75">
                  <div>
                    <p className="font-semibold text-primary">{settings.paymentProviders[key].label}</p>
                    <p className="text-[11px] text-muted">Not connected yet (provider interface ready)</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-pill bg-line text-muted text-[11px] font-semibold">Disabled</span>
                </div>
              ))}
            </div>
          </section>

          {/* Danger Zone Switches (Owner Only) */}
          {canDanger && (
            <section className="bg-bg border border-accent/40 rounded-card p-5 shadow-warm space-y-3">
              <h2 className="font-display text-base font-semibold text-accent flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                <span>Store Availability Controls (Owner Only)</span>
              </h2>
              <label className="flex items-center justify-between p-3 rounded-xl bg-bg-alt border border-line cursor-pointer">
                <div>
                  <span className="font-semibold text-primary block">Accept Orders</span>
                  <span className="text-xs text-muted">When off, checkout shows a friendly “orders are paused” notice.</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.acceptOrders}
                  onChange={(e) => {
                    const next = { ...settings, acceptOrders: e.target.checked };
                    setSettings(next);
                    const res = saveStoreSettings(session, next);
                    if (res.ok) {
                      setMsg({
                        type: 'ok',
                        text: e.target.checked
                          ? 'Orders are now OPEN on the storefront.'
                          : 'Orders are now PAUSED on the storefront.'
                      });
                    } else {
                      setMsg({ type: 'err', text: res.error || 'Could not update setting.' });
                    }
                  }}
                  className="w-5 h-5 accent-secondary"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-bg-alt border border-line cursor-pointer">
                <div>
                  <span className="font-semibold text-primary block">Maintenance Mode</span>
                  <span className="text-xs text-muted">Temporarily display a store maintenance banner.</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => {
                    const next = { ...settings, maintenanceMode: e.target.checked };
                    setSettings(next);
                    const res = saveStoreSettings(session, next);
                    if (res.ok) {
                      setMsg({
                        type: 'ok',
                        text: e.target.checked
                          ? 'Maintenance Mode is now ON (banner visible on storefront).'
                          : 'Maintenance Mode is now OFF.'
                      });
                    } else {
                      setMsg({ type: 'err', text: res.error || 'Could not update setting.' });
                    }
                  }}
                  className="w-5 h-5 accent-accent"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-bg-alt border border-line cursor-pointer">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-primary" />
                  <div>
                    <span className="font-semibold text-primary block">Two-Factor Authentication (Authenticator App)</span>
                    <span className="text-xs text-muted">Optional TOTP enrollment for Owner login.</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={totpEnabled}
                  onChange={(e) => {
                    setTotpEnabled(e.target.checked);
                    setMsg({
                      type: 'ok',
                      text: e.target.checked
                        ? '2FA TOTP enabled for Owner account (enroll via Supabase MFA in production).'
                        : '2FA TOTP disabled.'
                    });
                  }}
                  className="w-5 h-5 accent-primary"
                />
              </label>
            </section>
          )}

          {/* Bilingual Policies (sanitized on save) */}
          <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-3">
            <h2 className="font-display text-base font-semibold text-primary">Policies (Bilingual Rich Text · Sanitized)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-primary mb-1">Delivery Policy (EN)</label>
                <textarea
                  rows={2}
                  value={settings.policies.deliveryEn}
                  onChange={(e) =>
                    setSettings({ ...settings, policies: { ...settings.policies, deliveryEn: e.target.value } })
                  }
                  className="w-full p-2.5 rounded-xl bg-bg-alt border border-line text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-primary mb-1">ডেলিভারি নীতিমালা (বাংলা)</label>
                <textarea
                  rows={2}
                  value={settings.policies.deliveryBn}
                  onChange={(e) =>
                    setSettings({ ...settings, policies: { ...settings.policies, deliveryBn: e.target.value } })
                  }
                  className="w-full p-2.5 rounded-xl bg-bg-alt border border-line text-xs"
                />
              </div>
            </div>
          </section>

          <button type="submit" className="btn-primary text-xs py-2.5 px-6">
            <Save className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </form>
      )}

      {/* My Account Security */}
      <section className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-4 text-xs sm:text-sm">
        <h2 className="font-display text-base font-semibold text-primary flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-accent" />
          <span>My Account (@{session.username})</span>
        </h2>
        <form onSubmit={handlePasswordSubmit} className="flex flex-col sm:flex-row gap-2">
          <input
            type="password"
            required
            placeholder="New strong password (10+ chars, upper, lower, digit)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="flex-1 min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
          />
          <button type="submit" className="btn-secondary text-xs py-2 px-4 min-h-[42px]">
            Change Password
          </button>
        </form>
        <div className="pt-2 border-t border-line flex justify-end">
          <button
            type="button"
            onClick={async () => {
              await logoutAdmin(true);
              onLogout();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
          >
            <LogOut className="w-4 h-4" />
            <span>Log out everywhere</span>
          </button>
        </div>
      </section>
    </div>
  );
}
